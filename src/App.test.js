import { render, screen } from '@testing-library/react';
import App from './App';

test('renders User Explorer app', () => {
  render(<App />);
  // App should show loading state initially
  const loadingElement = screen.getByText(/loading users/i);
  expect(loadingElement).toBeInTheDocument();
});
