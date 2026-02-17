import React from 'react';
import { Balance } from '../../types';
import { dataStore } from '../../data/store';
import { optimizeSettlements } from '../../utils/balanceCalculations';

interface BalanceSummaryProps {
  balances: Balance[];
  groupId?: string;
}

export const BalanceSummary: React.FC<BalanceSummaryProps> = ({ 
  balances, 
  groupId 
}) => {
  const getUserById = (userId: string) => {
    return dataStore.getUserById(userId);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const settlements = optimizeSettlements(balances);

  const positiveBalances = balances.filter(b => b.isPositive && b.amount > 0);
  const negativeBalances = balances.filter(b => !b.isPositive && b.amount > 0);

  return (
    <div className="bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Balance Summary
        </h3>

        {balances.length === 0 || balances.every(b => b.amount === 0) ? (
          <div className="text-center py-4 text-gray-500">
            All settled up! No outstanding balances.
          </div>
        ) : (
          <div className="space-y-6">
            {/* People who are owed money */}
            {positiveBalances.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-green-600 mb-2">
                  People who are owed money:
                </h4>
                <div className="space-y-2">
                  {positiveBalances.map((balance) => {
                    const user = getUserById(balance.userId);
                    return (
                      <div key={balance.userId} className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-sm text-gray-900">{user?.name}</span>
                        <span className="text-sm font-medium text-green-600">
                          +{formatCurrency(balance.amount)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* People who owe money */}
            {negativeBalances.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-red-600 mb-2">
                  People who owe money:
                </h4>
                <div className="space-y-2">
                  {negativeBalances.map((balance) => {
                    const user = getUserById(balance.userId);
                    return (
                      <div key={balance.userId} className="flex justify-between items-center py-2 border-b border-gray-100">
                        <span className="text-sm text-gray-900">{user?.name}</span>
                        <span className="text-sm font-medium text-red-600">
                          -{formatCurrency(balance.amount)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optimized settlements */}
            {settlements.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-indigo-600 mb-2">
                  Recommended settlements:
                </h4>
                <div className="space-y-2">
                  {settlements.map((settlement, index) => {
                    const fromUser = getUserById(settlement.fromUserId);
                    const toUser = getUserById(settlement.toUserId);
                    return (
                      <div key={index} className="flex justify-between items-center py-2 px-3 bg-indigo-50 rounded">
                        <span className="text-sm text-gray-900">
                          {fromUser?.name} → {toUser?.name}
                        </span>
                        <span className="text-sm font-medium text-indigo-600">
                          {formatCurrency(settlement.amount)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  These are the minimum number of transactions to settle all balances.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
