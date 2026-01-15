//components/UserList
"use client";

import { useState } from 'react';
import UserCard from './UserCard';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserList({ initialUsers }: { initialUsers: User[] }) {
  const [search, setSearch] = useState('');

  const filteredUsers = initialUsers.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '8px', marginBottom: '15px', width: '250px' }}
      />

      <div>
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}