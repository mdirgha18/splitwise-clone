# Splitwise Clone

A modern expense splitting application built with React, TypeScript, and Tailwind CSS.

## Features

- **User Authentication**: Login and registration system
- **Expense Management**: Add, view, and delete expenses
- **Group Management**: Create groups and manage members
- **Balance Calculations**: Automatic balance calculations and settlement recommendations
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Instant balance updates when expenses are added

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Date Handling**: date-fns
- **State Management**: React Context API
- **Data Storage**: In-memory data store (for demonstration)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd splitwise
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Authentication

1. **Register**: Create a new account with your name, email, and password
2. **Login**: Sign in with your email and password

### Managing Expenses

1. **Add Expense**: Click "Add Expense" button to create a new expense
2. **Split Options**: Choose between equal split or custom amounts
3. **Select Members**: Choose who to split the expense with
4. **View Expenses**: See all expenses in the Expenses tab

### Managing Groups

1. **Create Group**: Click "Create Group" to form a new group
2. **Add Members**: Select users to be part of the group
3. **Group Expenses**: Add expenses specific to a group
4. **Group Balances**: View balances within each group

### Balance Management

1. **View Balances**: Check the Balances tab to see who owes whom
2. **Settlement Recommendations**: Get optimized settlement suggestions
3. **Personal Balance**: Track your overall balance across all expenses

## Project Structure

```
src/
├── components/
│   ├── Auth/           # Authentication components
│   ├── Dashboard/      # Main dashboard component
│   ├── Expenses/       # Expense-related components
│   ├── Groups/         # Group management components
│   └── Balances/       # Balance display components
├── contexts/          # React Context providers
├── data/              # Data store and utilities
├── types/             # TypeScript type definitions
├── utils/             # Utility functions
└── App.tsx            # Main application component
```

## Key Components

### Data Models

- **User**: User information and authentication
- **Expense**: Expense details and split information
- **Group**: Group management and member relationships
- **Settlement**: Settlement transactions between users

### Balance Calculation Algorithm

The application uses an optimized settlement algorithm that:
1. Calculates net balances for all users
2. Separates debtors and creditors
3. Generates minimum number of transactions to settle all debts

## Sample Data

The application comes pre-loaded with sample data including:
- 3 sample users
- 1 sample group ("Roommates")
- 2 sample expenses

## Available Scripts

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Future Enhancements

- [ ] Backend API integration
- [ ] Real-time updates with WebSockets
- [ ] Expense categories and tags
- [ ] Receipt image upload
- [ ] Email notifications
- [ ] Mobile app
- [ ] Data persistence with database
- [ ] Advanced reporting and analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built as a demonstration of modern React development practices
- Inspired by the popular Splitwise expense splitting application
