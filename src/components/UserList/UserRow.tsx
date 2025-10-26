import React from 'react';
import { User } from '../../types/user';

interface UserRowProps {
  user: User;
  onViewDetails: (user: User) => void;
}

export const UserRow: React.FC<UserRowProps> = ({ user, onViewDetails }) => {
  return (
    <tr className="user-row">
      <td>{user.name}</td>
      <td>{user.username}</td>
      <td>{user.email}</td>
      <td>{user.company.name}</td>
      <td>{user.address.city}</td>
      <td>
        <button onClick={() => onViewDetails(user)} className="view-details-btn">
          View Details
        </button>
      </td>
    </tr>
  );
};
