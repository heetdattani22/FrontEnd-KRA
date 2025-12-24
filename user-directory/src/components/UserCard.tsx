import React from 'react';
import type { User } from '../types';

interface UserCardProps {
  user: User;
  toggleActive: (id: number) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, toggleActive }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Status: {user.active ? 'Active' : 'Inactive'}</p>
      <button onClick={() => toggleActive(user.id)}>
        {user.active ? 'Deactivate' : 'Activate'}
      </button>
    </div>
  );
};

export default UserCard;
