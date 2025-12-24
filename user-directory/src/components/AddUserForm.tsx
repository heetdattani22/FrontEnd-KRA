import React, { useState } from 'react';
import type { User } from '../types';

interface AddUserFormProps {
  addUser: (user: Omit<User, 'id'>) => void; // exclude id, it will be generated
}

const AddUserForm: React.FC<AddUserFormProps> = ({ addUser }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<User['role']>('viewer');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addUser({ name, email, role, active: true });
    setName('');
    setEmail('');
    setRole('viewer');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <select value={role} onChange={e => setRole(e.target.value as User['role'])}>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
        <option value="viewer">Viewer</option>
      </select>
      <button type="submit">Add User</button>
    </form>
  );
};

export default AddUserForm;
