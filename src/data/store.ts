import { User, Expense, Group, Settlement } from '../types';

// In-memory data store for demonstration
class DataStore {
  private users: User[] = [];
  private expenses: Expense[] = [];
  private groups: Group[] = [];
  private settlements: Settlement[] = [];

  constructor() {
    this.initializeSampleData();
  }

  // User methods
  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  addUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      ...user,
      id: `user_${Date.now()}_${Math.random()}`,
      createdAt: new Date()
    };
    this.users.push(newUser);
    return newUser;
  }

  // Expense methods
  getExpenses(): Expense[] {
    return this.expenses;
  }

  getExpensesByGroup(groupId: string): Expense[] {
    return this.expenses.filter(expense => expense.groupId === groupId);
  }

  addExpense(expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Expense {
    const newExpense: Expense = {
      ...expense,
      id: `expense_${Date.now()}_${Math.random()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.expenses.push(newExpense);
    return newExpense;
  }

  updateExpense(id: string, updates: Partial<Expense>): Expense | null {
    const index = this.expenses.findIndex(expense => expense.id === id);
    if (index === -1) return null;
    
    this.expenses[index] = {
      ...this.expenses[index],
      ...updates,
      updatedAt: new Date()
    };
    return this.expenses[index];
  }

  deleteExpense(id: string): boolean {
    const index = this.expenses.findIndex(expense => expense.id === id);
    if (index === -1) return false;
    
    this.expenses.splice(index, 1);
    return true;
  }

  // Group methods
  getGroups(): Group[] {
    return this.groups;
  }

  getGroupById(id: string): Group | undefined {
    return this.groups.find(group => group.id === id);
  }

  addGroup(group: Omit<Group, 'id' | 'createdAt' | 'updatedAt'>): Group {
    const newGroup: Group = {
      ...group,
      id: `group_${Date.now()}_${Math.random()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.groups.push(newGroup);
    return newGroup;
  }

  updateGroup(id: string, updates: Partial<Group>): Group | null {
    const index = this.groups.findIndex(group => group.id === id);
    if (index === -1) return null;
    
    this.groups[index] = {
      ...this.groups[index],
      ...updates,
      updatedAt: new Date()
    };
    return this.groups[index];
  }

  deleteGroup(id: string): boolean {
    const index = this.groups.findIndex(group => group.id === id);
    if (index === -1) return false;
    
    this.groups.splice(index, 1);
    // Also remove expenses associated with this group
    this.expenses = this.expenses.filter(expense => expense.groupId !== id);
    return true;
  }

  // Settlement methods
  getSettlements(): Settlement[] {
    return this.settlements;
  }

  addSettlement(settlement: Omit<Settlement, 'id' | 'createdAt'>): Settlement {
    const newSettlement: Settlement = {
      ...settlement,
      id: `settlement_${Date.now()}_${Math.random()}`,
      createdAt: new Date()
    };
    this.settlements.push(newSettlement);
    return newSettlement;
  }

  // Initialize with sample data
  private initializeSampleData() {
    // Sample users
    const user1 = this.addUser({
      name: 'John Doe',
      email: 'john@example.com'
    });

    const user2 = this.addUser({
      name: 'Jane Smith',
      email: 'jane@example.com'
    });

    const user3 = this.addUser({
      name: 'Bob Johnson',
      email: 'bob@example.com'
    });

    // Sample group
    const group1 = this.addGroup({
      name: 'Roommates',
      description: 'Apartment expenses',
      members: [user1.id, user2.id, user3.id],
      createdBy: user1.id
    });

    // Sample expenses
    this.addExpense({
      description: 'Grocery shopping',
      amount: 150,
      currency: 'USD',
      date: new Date('2024-01-15'),
      paidBy: user1.id,
      splitBetween: [
        { userId: user1.id, amount: 50 },
        { userId: user2.id, amount: 50 },
        { userId: user3.id, amount: 50 }
      ],
      groupId: group1.id
    });

    this.addExpense({
      description: 'Electricity bill',
      amount: 90,
      currency: 'USD',
      date: new Date('2024-01-20'),
      paidBy: user2.id,
      splitBetween: [
        { userId: user1.id, amount: 30 },
        { userId: user2.id, amount: 30 },
        { userId: user3.id, amount: 30 }
      ],
      groupId: group1.id
    });
  }
}

export const dataStore = new DataStore();
