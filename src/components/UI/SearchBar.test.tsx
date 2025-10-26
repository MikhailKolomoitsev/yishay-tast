import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from './SearchBar';

describe('SearchBar Component', () => {
  it('renders with default placeholder', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText('Search users...');
    expect(input).toBeInTheDocument();
  });

  it('renders with custom placeholder', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} placeholder="Find users..." />);

    const input = screen.getByPlaceholderText('Find users...');
    expect(input).toBeInTheDocument();
  });

  it('calls onSearch when user types', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText('Search users...');
    fireEvent.change(input, { target: { value: 'John' } });

    expect(mockOnSearch).toHaveBeenCalledWith('John');
  });

  it('calls onSearch multiple times as user types', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText('Search users...');

    fireEvent.change(input, { target: { value: 'J' } });
    expect(mockOnSearch).toHaveBeenCalledWith('J');

    fireEvent.change(input, { target: { value: 'Jo' } });
    expect(mockOnSearch).toHaveBeenCalledWith('Jo');

    fireEvent.change(input, { target: { value: 'John' } });
    expect(mockOnSearch).toHaveBeenCalledWith('John');

    expect(mockOnSearch).toHaveBeenCalledTimes(3);
  });

  it('has correct CSS class', () => {
    const mockOnSearch = jest.fn();
    render(<SearchBar onSearch={mockOnSearch} />);

    const input = screen.getByPlaceholderText('Search users...');
    expect(input).toHaveClass('search-input');
  });
});
