import { ChevronLeft } from 'lucide-react';

export default function Header({ selectedUser, onBack }) {
  return (
    <div className="p-4 border-b border-accent border-opacity-20 bg-secondary bg-opacity-50 backdrop-blur-md flex items-center gap-3">
      <button
        onClick={onBack}
        className="md:hidden text-accent hover:text-blue-400 transition p-1"
      >
        <ChevronLeft size={24} />
      </button>

      <div className="relative">
        <div className="text-3xl">{selectedUser.avatar}</div>
        {selectedUser.online && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-secondary"></div>
        )}
      </div>

      <div className="flex-1">
        <h2 className="text-neutral font-semibold">{selectedUser.name}</h2>
        <p className="text-neutral text-opacity-60 text-sm">
          {selectedUser.online ? (
            <span>Online</span>
          ) : (
            <span>{selectedUser.lastSeen}</span>
          )}
        </p>
      </div>
    </div>
  );
}