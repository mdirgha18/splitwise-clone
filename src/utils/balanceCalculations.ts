import { Expense, Balance, Settlement, GroupBalance } from '../types';

export function calculateBalances(expenses: Expense[], userIds: string[]): Balance[] {
  const balances: { [userId: string]: number } = {};
  
  // Initialize balances for all users
  userIds.forEach(id => {
    balances[id] = 0;
  });

  // Calculate balances from expenses
  expenses.forEach(expense => {
    // Add the full amount to the person who paid
    balances[expense.paidBy] += expense.amount;
    
    // Subtract each person's share
    expense.splitBetween.forEach(split => {
      balances[split.userId] -= split.amount;
    });
  });

  // Convert to Balance array format
  return Object.entries(balances).map(([userId, amount]) => ({
    userId,
    amount: Math.abs(amount),
    isPositive: amount >= 0
  }));
}

export function calculateGroupBalances(expenses: Expense[], groups: any[]): GroupBalance[] {
  const groupBalances: { [groupId: string]: Balance[] } = {};
  
  groups.forEach(group => {
    const groupExpenses = expenses.filter(expense => expense.groupId === group.id);
    const balances = calculateBalances(groupExpenses, group.members);
    groupBalances[group.id] = balances;
  });

  return Object.entries(groupBalances).map(([groupId, balances]) => ({
    groupId,
    balances
  }));
}

export function optimizeSettlements(balances: Balance[]): Settlement[] {
  const settlements: Settlement[] = [];
  const debtors: { userId: string; amount: number }[] = [];
  const creditors: { userId: string; amount: number }[] = [];

  // Separate debtors and creditors
  balances.forEach(balance => {
    if (balance.isPositive) {
      creditors.push({ userId: balance.userId, amount: balance.amount });
    } else {
      debtors.push({ userId: balance.userId, amount: balance.amount });
    }
  });

  // Optimize settlements
  let debtorIndex = 0;
  let creditorIndex = 0;

  while (debtorIndex < debtors.length && creditorIndex < creditors.length) {
    const debtor = debtors[debtorIndex];
    const creditor = creditors[creditorIndex];
    
    const settlementAmount = Math.min(debtor.amount, creditor.amount);
    
    settlements.push({
      id: `settlement_${Date.now()}_${Math.random()}`,
      fromUserId: debtor.userId,
      toUserId: creditor.userId,
      amount: settlementAmount,
      settledAt: new Date(),
      createdAt: new Date()
    });

    // Update remaining amounts
    debtor.amount -= settlementAmount;
    creditor.amount -= settlementAmount;

    // Move to next person if their amount is settled
    if (debtor.amount === 0) debtorIndex++;
    if (creditor.amount === 0) creditorIndex++;
  }

  return settlements;
}

export function splitEqually(amount: number, userIds: string[]): { userId: string; amount: number }[] {
  const shareAmount = amount / userIds.length;
  return userIds.map(userId => ({
    userId,
    amount: shareAmount
  }));
}

export function splitByPercentage(amount: number, splits: { userId: string; percentage: number }[]): { userId: string; amount: number }[] {
  return splits.map(split => ({
    userId: split.userId,
    amount: (amount * split.percentage) / 100
  }));
}

export function splitByCustomAmounts(splits: { userId: string; amount: number }[]): { userId: string; amount: number }[] {
  return splits;
}
