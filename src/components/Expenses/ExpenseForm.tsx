import React, { useState } from 'react';
import { Expense, SplitItem } from '../../types';
import { dataStore } from '../../data/store';
import { splitEqually } from '../../utils/balanceCalculations';
import { useAuth } from '../../contexts/AuthContext';

interface ExpenseFormProps {
  groupId?: string;
  onExpenseCreated?: (expense: Expense) => void;
  onCancel?: () => void;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ 
  groupId, 
  onExpenseCreated, 
  onCancel 
}) => {
  const { currentUser } = useAuth();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [splitType, setSplitType] = useState<'equal' | 'custom'>('equal');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [customSplits, setCustomSplits] = useState<{ [userId: string]: string }>({});
  const [error, setError] = useState('');

  const users = dataStore.getUsers();
  const groups = dataStore.getGroups();
  const selectedGroup = groups.find(g => g.id === groupId);

  React.useEffect(() => {
    if (selectedGroup) {
      setSelectedUsers(selectedGroup.members);
    } else if (currentUser) {
      setSelectedUsers([currentUser.id]);
    }
  }, [selectedGroup, currentUser]);

  const handleUserToggle = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleCustomSplitChange = (userId: string, value: string) => {
    setCustomSplits(prev => ({
      ...prev,
      [userId]: value
    }));
  };

  const calculateSplits = (): SplitItem[] => {
    if (selectedUsers.length === 0) return [];

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) return [];

    if (splitType === 'equal') {
      return splitEqually(amountNum, selectedUsers).map(split => ({
        userId: split.userId,
        amount: split.amount
      }));
    } else {
      return selectedUsers.map(userId => ({
        userId,
        amount: parseFloat(customSplits[userId] || '0')
      })).filter(split => split.amount > 0);
    }
  };

  const validateSplits = (): boolean => {
    const splits = calculateSplits();
    const totalSplitAmount = splits.reduce((sum, split) => sum + split.amount, 0);
    const expenseAmount = parseFloat(amount);
    
    return Math.abs(totalSplitAmount - expenseAmount) < 0.01;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!description.trim()) {
      setError('Description is required');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      setError('Valid amount is required');
      return;
    }

    if (selectedUsers.length === 0) {
      setError('At least one person must be selected for splitting');
      return;
    }

    if (!validateSplits()) {
      setError('Split amounts must equal the total expense amount');
      return;
    }

    try {
      const splits = calculateSplits();
      const newExpense = dataStore.addExpense({
        description: description.trim(),
        amount: parseFloat(amount),
        currency: 'USD',
        date: new Date(date),
        paidBy: currentUser?.id || '',
        splitBetween: splits,
        groupId
      });

      onExpenseCreated?.(newExpense);
      
      // Reset form
      setDescription('');
      setAmount('');
      setDate(new Date().toISOString().split('T')[0]);
      setCustomSplits({});
      
    } catch (err) {
      setError('Failed to create expense. Please try again.');
    }
  };

  return (
    <div className="bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Add New Expense
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="What's this expense for?"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Amount
              </label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Split Type
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="equal"
                  checked={splitType === 'equal'}
                  onChange={(e) => setSplitType(e.target.value as 'equal' | 'custom')}
                  className="mr-2"
                />
                Split equally
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="custom"
                  checked={splitType === 'custom'}
                  onChange={(e) => setSplitType(e.target.value as 'equal' | 'custom')}
                  className="mr-2"
                />
                Custom amounts
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Split between
            </label>
            <div className="space-y-2">
              {users.map(user => (
                <div key={user.id} className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => handleUserToggle(user.id)}
                      className="mr-2"
                    />
                    {user.name}
                  </label>
                  {splitType === 'custom' && selectedUsers.includes(user.id) && (
                    <input
                      type="number"
                      step="0.01"
                      value={customSplits[user.id] || ''}
                      onChange={(e) => handleCustomSplitChange(user.id, e.target.value)}
                      className="w-24 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="0.00"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Add Expense
            </button>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-gray-300 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
