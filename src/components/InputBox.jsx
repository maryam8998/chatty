import { useState } from 'react';
import { Send } from 'lucide-react';

export default function InputBox({ onSendMessage, onTyping }) {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleChange = (e) => {
    setMessage(e.target.value);

    if (!isTyping) {
      setIsTyping(true);
      onTyping(true);

      setTimeout(() => {
        setIsTyping(false);
        onTyping(false);
      }, 3000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
      setIsTyping(false);
      onTyping(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t border-accent border-opacity-20 bg-secondary bg-opacity-50">
      <div className="flex gap-3">
        <input
          type="text"
          value={message}
          onChange={handleChange}
          placeholder="Type a message..."
          className="flex-1 bg-primary bg-opacity-50 border border-accent border-opacity-20 rounded-lg px-4 py-2 text-neutral placeholder-neutral placeholder-opacity-40 focus:outline-none focus:border-accent focus:border-opacity-60 transition"
        />
        <button
          type="submit"
          disabled={!message.trim()}
          className="bg-accent hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-primary px-4 sm:px-6 py-2 rounded-lg transition flex items-center justify-center"
        >
          <Send size={18} />
        </button>
      </div>
    </form>
  );
}