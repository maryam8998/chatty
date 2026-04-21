import { Search } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar({ users, selectedUser, onSelectUser }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full md:w-80 flex flex-col bg-secondary bg-opacity-50 border-r border-accent border-opacity-20 h-full">
      <div className="p-4 border-b border-accent border-opacity-20">
        <h1 className="text-2xl font-bold text-neutral mb-4">Messages</h1>

        <div className="relative">
          <Search size={18} className="absolute left-3 top-3 text-accent opacity-60" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-primary bg-opacity-50 border border-accent border-opacity-20 rounded-lg pl-10 pr-4 py-2 text-neutral text-sm placeholder-neutral placeholder-opacity-40 focus:outline-none focus:border-accent focus:border-opacity-60 transition"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredUsers.length === 0 ? (
          <div className="p-4 text-center">
            <p className="text-neutral text-opacity-60">No users found</p>
          </div>
        ) : (
          <div className="space-y-2 p-2">
            {filteredUsers.map(user => (
              <button
                key={user.id}
                onClick={() => onSelectUser(user)}
                className={`w-full p-3 rounded-lg transition flex items-center gap-3 ${
                  selectedUser?.id === user.id
                    ? 'bg-accent bg-opacity-20 border border-accent border-opacity-60'
                    : 'hover:bg-primary hover:bg-opacity-50'
                }`}
              >
                <div className="relative">
                  <div className="text-2xl">{user.avatar}</div>
                  {user.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-secondary"></div>
                  )}
                </div>

                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-neutral font-medium text-sm">{user.name}</p>
                    {user.unread > 0 && (
                      <span className="bg-danger text-white text-xs font-bold px-2 py-1 rounded-full">{user.unread}</span>
                    )}
                  </div>
                  <p className="text-neutral text-opacity-60 text-xs truncate">{user.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}