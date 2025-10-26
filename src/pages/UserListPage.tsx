import React, { useState, useMemo, useEffect } from 'react';
import { UserList } from '../components/UserList';
import { SearchBar } from '../components/UI/SearchBar';
import { SortDropdown, SortOption } from '../components/UI/SortDropdown';
import { Pagination } from '../components/UI/Pagination';
import { Loader } from '../components/UI/Loader';
import { ErrorMessage } from '../components/UI/ErrorMessage';
import { UserDetails } from '../components/UserDetails/UserDetails';
import { useUsers } from '../hooks/useUsers';
import { User } from '../types/user';

const ITEMS_PER_PAGE = 5;

export const UserListPage: React.FC = () => {
  const { users, loading, error } = useUsers();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('name-asc');
  const [currentPage, setCurrentPage] = useState(1);

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
  };

  const handleCloseDetails = () => {
    setSelectedUser(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page on new search
  };

  const handleSortChange = (option: SortOption) => {
    setSortOption(option);
    setCurrentPage(1); // Reset to first page on sort change
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Filter and sort users
  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.username.toLowerCase().includes(query)
      );
    }

    // Sort based on selected option
    result.sort((a, b) => {
      switch (sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'city-asc':
          return a.address.city.localeCompare(b.address.city);
        case 'city-desc':
          return b.address.city.localeCompare(a.address.city);
        default:
          return 0;
      }
    });

    return result;
  }, [users, searchQuery, sortOption]);

  // Paginate users
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredAndSortedUsers.slice(startIndex, endIndex);
  }, [filteredAndSortedUsers, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedUsers.length / ITEMS_PER_PAGE);

  // Reset to page 1 if current page exceeds total pages
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="user-list-page">
      <h1>User Explorer</h1>

      <div className="controls-container">
        <SearchBar onSearch={handleSearch} placeholder="Search by name or username..." />
        <div className="sort-container">
          <label htmlFor="sort-select">Sort by:</label>
          <SortDropdown onSortChange={handleSortChange} currentSort={sortOption} />
        </div>
      </div>

      <div className="results-info">
        Showing {filteredAndSortedUsers.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredAndSortedUsers.length)} of {filteredAndSortedUsers.length} users
      </div>

      <UserList users={paginatedUsers} onViewDetails={handleViewDetails} />

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {selectedUser && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleCloseDetails}>×</button>
            <UserDetails user={selectedUser} />
          </div>
        </div>
      )}
    </div>
  );
};
