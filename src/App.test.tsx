import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Splitwise login form', () => {
  render(<App />);
  const splitwiseElement = screen.getByText(/Sign in to Splitwise/i);
  expect(splitwiseElement).toBeInTheDocument();
});
