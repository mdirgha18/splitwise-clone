import React, { useState } from 'react';
import { Expense, Group } from '../../types';
import { dataStore } from '../../data/store';
import { calculateBalances } from '../../utils/balanceCalculations';
import { ExpenseForm } from '../Expenses/ExpenseForm';
import { ExpenseList } from '../Expenses/ExpenseList';
import { GroupForm } from '../Groups/GroupForm';
import { GroupList } from '../Groups/GroupList';
import { BalanceSummary } from '../Balances/BalanceSummary';

type ViewType = 'overview' | 'expenses' | 'groups' | 'balances';

export const Dashboard: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('overview');
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showGroupForm, setShowGroupForm] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  const expenses = selectedGroup 
    ? dataStore.getExpensesByGroup(selectedGroup.id)
    : dataStore.getExpenses();
  
  const groups = dataStore.getGroups();
  const allUsers = dataStore.getUsers();

  const balances = selectedGroup
    ? calculateBalances(expenses, selectedGroup.members)
    : calculateBalances(expenses, allUsers.map(u => u.id));

  const handleExpenseCreated = (expense: Expense) => {
    setShowExpenseForm(false);
    // Force re-render by updating state
    setCurrentView(prev => prev);
  };

  const handleGroupCreated = (group: Group) => {
    setShowGroupForm(false);
    setCurrentView(prev => prev);
  };

  const handleSelectGroup = (group: Group) => {
    setSelectedGroup(group);
    setCurrentView('overview');
  };

  const handleDeleteExpense = (expenseId: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      dataStore.deleteExpense(expenseId);
      setCurrentView(prev => prev);
    }
  };

  const handleDeleteGroup = (groupId: string) => {
    if (window.confirm('Are you sure you want to delete this group? All associated expenses will also be deleted.')) {
      dataStore.deleteGroup(groupId);
      if (selectedGroup?.id === groupId) {
        setSelectedGroup(null);
      }
      setCurrentView(prev => prev);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const yourBalance = balances.find(b => b.userId === dataStore.getUsers()[0]?.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Splitwise</h1>
              {selectedGroup && (
                <p className="text-sm text-gray-500 mt-1">
                  Group: {selectedGroup.name}
                  <button
                    onClick={() => setSelectedGroup(null)}
                    className="ml-2 text-indigo-600 hover:text-indigo-800"
                  >
                    (Clear)
                  </button>
                </p>
              )}
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowExpenseForm(true)}
                className="bg-indigo-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Add Expense
              </button>
              <button
                onClick={() => setShowGroupForm(true)}
                className="bg-green-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Create Group
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'expenses', label: 'Expenses' },
              { key: 'groups', label: 'Groups' },
              { key: 'balances', label: 'Balances' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setCurrentView(tab.key as ViewType)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  currentView === tab.key
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Modals */}
        {showExpenseForm && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <ExpenseForm
                groupId={selectedGroup?.id}
                onExpenseCreated={handleExpenseCreated}
                onCancel={() => setShowExpenseForm(false)}
              />
            </div>
          </div>
        )}

        {showGroupForm && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
              <GroupForm
                onGroupCreated={handleGroupCreated}
                onCancel={() => setShowGroupForm(false)}
              />
            </div>
          </div>
        )}

        {/* View Content */}
        {currentView === 'overview' && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-indigo-500 rounded-md flex items-center justify-center">
                        <span className="text-white text-sm font-medium">$</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Total Expenses
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {formatCurrency(totalExpenses)}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                        <span className="text-white text-sm font-medium">📊</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Your Balance
                        </dt>
                        <dd className={`text-lg font-medium ${
                          yourBalance?.isPositive ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {yourBalance ? 
                            (yourBalance.isPositive ? '+' : '-') + formatCurrency(yourBalance.amount) :
                            '$0.00'
                          }
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                        <span className="text-white text-sm font-medium">📝</span>
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Total Expenses
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {expenses.length}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Expenses */}
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Expenses</h2>
              <ExpenseList 
                expenses={expenses.slice(0, 5)} 
                onDelete={handleDeleteExpense}
              />
            </div>
          </div>
        )}

        {currentView === 'expenses' && (
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">All Expenses</h2>
            <ExpenseList 
              expenses={expenses} 
              onDelete={handleDeleteExpense}
            />
          </div>
        )}

        {currentView === 'groups' && (
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Groups</h2>
            <GroupList 
              groups={groups}
              onSelectGroup={handleSelectGroup}
              onDelete={handleDeleteGroup}
            />
          </div>
        )}

        {currentView === 'balances' && (
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">Balances</h2>
            <BalanceSummary 
              balances={balances}
              groupId={selectedGroup?.id}
            />
          </div>
        )}
      </div>
    </div>
  );
};
