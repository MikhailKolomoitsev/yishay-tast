import React from 'react';

export type SortOption = 'name-asc' | 'name-desc' | 'city-asc' | 'city-desc';

interface SortDropdownProps {
  onSortChange: (sortOption: SortOption) => void;
  currentSort: SortOption;
}

export const SortDropdown: React.FC<SortDropdownProps> = ({ onSortChange, currentSort }) => {
  return (
    <select
      className="sort-dropdown"
      value={currentSort}
      onChange={(e) => onSortChange(e.target.value as SortOption)}
    >
      <option value="name-asc">Name (A-Z)</option>
      <option value="name-desc">Name (Z-A)</option>
      <option value="city-asc">City (A-Z)</option>
      <option value="city-desc">City (Z-A)</option>
    </select>
  );
};
