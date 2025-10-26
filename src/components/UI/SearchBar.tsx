import React from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = "Search users..." }) => {
  return (
    <input
      type="text"
      className="search-input"
      placeholder={placeholder}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};
