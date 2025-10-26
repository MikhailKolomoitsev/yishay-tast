import React from 'react';
import { User } from '../../types/user';

interface UserDetailsProps {
  user: User;
}

export const UserDetails: React.FC<UserDetailsProps> = ({ user }) => {
  return (
    <div className="user-details">
      <h2>{user.name}</h2>

      <div className="details-section">
        <h3>Basic Information</h3>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
      </div>

      <div className="details-section">
        <h3>Address</h3>
        <p><strong>Street:</strong> {user.address.street}, {user.address.suite}</p>
        <p><strong>City:</strong> {user.address.city}</p>
        <p><strong>Zipcode:</strong> {user.address.zipcode}</p>
        <p><strong>Coordinates:</strong> {user.address.geo.lat}, {user.address.geo.lng}</p>
      </div>

      <div className="details-section">
        <h3>Company</h3>
        <p><strong>Name:</strong> {user.company.name}</p>
        <p><strong>Catch Phrase:</strong> {user.company.catchPhrase}</p>
        <p><strong>Business:</strong> {user.company.bs}</p>
      </div>
    </div>
  );
};
