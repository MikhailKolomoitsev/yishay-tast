import React from 'react';
import { User } from '../../types/user';
import { UserRow } from './UserRow';

interface UserListProps {
  users: User[];
  onViewDetails: (user: User) => void;
}

export const UserList: React.FC<UserListProps> = ({ users, onViewDetails }) => {
  return (
    <div className="user-list">
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Company Name</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <UserRow key={user.id} user={user} onViewDetails={onViewDetails} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
