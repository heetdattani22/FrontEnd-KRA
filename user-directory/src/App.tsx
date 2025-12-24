import React, { useEffect, useState } from 'react';
import UserCard from './components/UserCard';
import AddUserForm from './components/AddUserForm';
import type { User, Status } from './types';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [filterRole, setFilterRole] = useState<'all' | User['role']>('all');
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async (): Promise<void> => {
    setStatus('loading');
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=5');
      const data = await res.json();

      // Map API data to User interface
      const mappedUsers: User[] = data.map((user: any, index: number) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: ['admin', 'editor', 'viewer'][index % 3] as User['role'],
        active: Math.random() > 0.5,
      }));

      setUsers(mappedUsers);
      setStatus('success');
    } catch {
      setError('Failed to fetch users');
      setStatus('error');
    }
  };

  const toggleActive = (id: number) => {
    setUsers(prev => prev.map(user => (user.id === id ? { ...user, active: !user.active } : user)));
  };

  const addUser = (user: Omit<User, 'id'>) => {
    const newUser: User = { ...user, id: Date.now() }; // generate unique id
    setUsers(prev => [...prev, newUser]);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = filterRole === 'all' ? users : users.filter(u => u.role === filterRole);

  if (status === 'loading') return <p>Loading users...</p>;
  if (status === 'error') return <p>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>User Directory (TS Demo)</h1>

      <AddUserForm addUser={addUser} />

      <label>
        Filter by role:
        <select value={filterRole} onChange={e => setFilterRole(e.target.value as any)}>
          <option value="all">All</option>
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
          <option value="viewer">Viewer</option>
        </select>
      </label>

      {filteredUsers.map(user => (
        <UserCard key={user.id} user={user} toggleActive={toggleActive} />
      ))}
    </div>
  );
};

export default App;
