import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { UserRow } from './UserRow';
import { User } from '../../types/user';

describe('UserRow Component', () => {
  const mockUser: User = {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'leanne@example.com',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: {
        lat: '-37.3159',
        lng: '81.1496',
      },
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets',
    },
  };

  const mockOnViewDetails = jest.fn();

  beforeEach(() => {
    mockOnViewDetails.mockClear();
  });

  it('renders user information correctly', () => {
    render(
      <table>
        <tbody>
          <UserRow user={mockUser} onViewDetails={mockOnViewDetails} />
        </tbody>
      </table>
    );

    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Bret')).toBeInTheDocument();
    expect(screen.getByText('leanne@example.com')).toBeInTheDocument();
    expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument();
    expect(screen.getByText('Gwenborough')).toBeInTheDocument();
  });

  it('renders View Details button', () => {
    render(
      <table>
        <tbody>
          <UserRow user={mockUser} onViewDetails={mockOnViewDetails} />
        </tbody>
      </table>
    );

    const button = screen.getByRole('button', { name: /view details/i });
    expect(button).toBeInTheDocument();
  });

  it('calls onViewDetails when button is clicked', () => {
    render(
      <table>
        <tbody>
          <UserRow user={mockUser} onViewDetails={mockOnViewDetails} />
        </tbody>
      </table>
    );

    const button = screen.getByRole('button', { name: /view details/i });
    fireEvent.click(button);

    expect(mockOnViewDetails).toHaveBeenCalledTimes(1);
    expect(mockOnViewDetails).toHaveBeenCalledWith(mockUser);
  });

  it('has correct CSS class on row', () => {
    const { container } = render(
      <table>
        <tbody>
          <UserRow user={mockUser} onViewDetails={mockOnViewDetails} />
        </tbody>
      </table>
    );

    const row = container.querySelector('.user-row');
    expect(row).toBeInTheDocument();
  });

  it('button has correct CSS class', () => {
    render(
      <table>
        <tbody>
          <UserRow user={mockUser} onViewDetails={mockOnViewDetails} />
        </tbody>
      </table>
    );

    const button = screen.getByRole('button', { name: /view details/i });
    expect(button).toHaveClass('view-details-btn');
  });
});
