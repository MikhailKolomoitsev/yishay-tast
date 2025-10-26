import React from 'react';
import { UserDetails } from '../components/UserDetails/UserDetails';
import { User } from '../types/user';

export const UserDetailsPage: React.FC = () => {
  // Mock user for demonstration
  const user: User = {
    id: 1,
    name: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com',
    address: {
      street: 'Main St',
      suite: 'Apt 1',
      city: 'New York',
      zipcode: '10001',
      geo: {
        lat: '40.7128',
        lng: '-74.0060'
      }
    },
    phone: '555-1234',
    website: 'johndoe.com',
    company: {
      name: 'Acme Corp',
      catchPhrase: 'Innovation at its best',
      bs: 'business solutions'
    }
  };

  return (
    <div>
      <UserDetails user={user} />
    </div>
  );
};
