import React from 'react';
import { Group } from '../../types';
import { dataStore } from '../../data/store';
import { format } from 'date-fns';

interface GroupListProps {
  groups: Group[];
  onSelectGroup?: (group: Group) => void;
  onEdit?: (group: Group) => void;
  onDelete?: (groupId: string) => void;
}

export const GroupList: React.FC<GroupListProps> = ({ 
  groups, 
  onSelectGroup,
  onEdit, 
  onDelete 
}) => {
  const getUserById = (userId: string) => {
    return dataStore.getUserById(userId);
  };

  const formatDate = (date: Date) => {
    return format(new Date(date), 'MMM dd, yyyy');
  };

  const getGroupExpensesCount = (groupId: string) => {
    return dataStore.getExpensesByGroup(groupId).length;
  };

  if (groups.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No groups found. Create your first group to start splitting expenses!
      </div>
    );
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {groups.map((group) => {
          const createdByUser = getUserById(group.createdBy);
          const memberNames = group.members.map(memberId => {
            const user = getUserById(memberId);
            return user?.name || 'Unknown';
          }).join(', ');
          
          const expensesCount = getGroupExpensesCount(group.id);

          return (
            <li key={group.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p 
                        className="text-sm font-medium text-indigo-600 truncate cursor-pointer hover:text-indigo-800"
                        onClick={() => onSelectGroup?.(group)}
                      >
                        {group.name}
                      </p>
                      <div className="ml-2 flex-shrink-0 flex">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {expensesCount} expenses
                        </span>
                      </div>
                    </div>
                    {group.description && (
                      <p className="mt-1 text-sm text-gray-500">
                        {group.description}
                      </p>
                    )}
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-500">
                          Members: <span className="font-medium ml-1">{memberNames}</span>
                        </p>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                        <p>Created by {createdByUser?.name} on {formatDate(group.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 flex-shrink-0 flex space-x-2">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(group)}
                        className="text-indigo-600 hover:text-indigo-900 text-sm"
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(group.id)}
                        className="text-red-600 hover:text-red-900 text-sm"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
