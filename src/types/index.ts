export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  currency: string;
  date: Date;
  paidBy: string; // User ID
  splitBetween: SplitItem[];
  groupId?: string; // Optional group ID
  createdAt: Date;
  updatedAt: Date;
}

export interface SplitItem {
  userId: string;
  amount: number;
  percentage?: number;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  members: string[]; // User IDs
  createdBy: string; // User ID
  createdAt: Date;
  updatedAt: Date;
}

export interface Settlement {
  id: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  groupId?: string;
  settledAt: Date;
  createdAt: Date;
}

export interface Balance {
  userId: string;
  amount: number;
  isPositive: boolean; // true if user is owed money, false if user owes money
}

export interface GroupBalance {
  groupId: string;
  balances: Balance[];
}
