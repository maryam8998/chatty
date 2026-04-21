import { useState } from 'react';
import Sidebar from './components/Sidebar';

import Header from './components/Header';
import MessageList from './components/MessageList';
import InputBox from './components/InputBox';
import { mockUsers, mockConversations } from './data/mockData';
import './index.css';

function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Handle mobile chat open
  const handleSelectUser = (user) => {
    setSelectedUser(user);
    if (mockConversations[user.id]) {
      setMessages(mockConversations[user.id]);
    }
    setIsTyping(false);
  };

  // Handle mobile back button
  const handleBackToUsers = () => {
    setSelectedUser(null);
    setMessages([]);
  };

  const handleSendMessage = (messageText) => {
    const newMessage = {
      id: messages.length + 1,
      sender: 'You',
      senderId: 'user',
      message: messageText,
      timestamp: new Date(),
      isCurrentUser: true,
    };

    setMessages([...messages, newMessage]);

    setTimeout(() => {
      setIsTyping(true);
    }, 500);

    setTimeout(() => {
      const replyMessage = {
        id: messages.length + 2,
        sender: selectedUser.name,
        senderId: selectedUser.id,
        message: 'Thanks for your message! 😊',
        timestamp: new Date(),
        isCurrentUser: false,
      };
      setMessages(prev => [...prev, replyMessage]);
      setIsTyping(false);
    }, 2500);
  };

  const handleTyping = (typing) => {
    setIsTyping(typing);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary to-secondary overflow-hidden">
      {/* DESKTOP: Show sidebar always */}
      <div className="hidden md:block">
        <Sidebar
          users={mockUsers}
          selectedUser={selectedUser}
          onSelectUser={handleSelectUser}
        />
      </div>

      {/* DESKTOP: Show chat window */}
      <div className="hidden md:flex md:flex-1 flex-col h-full chat-slide-in">
        {selectedUser ? (
          <>
            <Header selectedUser={selectedUser} onBack={handleBackToUsers} />
            <MessageList messages={messages} selectedUser={selectedUser} isTyping={isTyping} />
            <InputBox onSendMessage={handleSendMessage} onTyping={handleTyping} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">💬</div>
              <p className="text-neutral text-opacity-60 text-lg">Select a chat to start messaging</p>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE: Show users list OR chat (not both) */}
      <div className="md:hidden w-full flex flex-col h-full">
        {!selectedUser ? (
          /* Users List - WhatsApp style */
          <Sidebar
            users={mockUsers}
            selectedUser={selectedUser}
            onSelectUser={handleSelectUser}
          />
        ) : (
          /* Chat Window - WhatsApp style */
          <div className="flex flex-col h-full chat-slide-in">
            <Header selectedUser={selectedUser} onBack={handleBackToUsers} />
            <MessageList messages={messages} selectedUser={selectedUser} isTyping={isTyping} />
            <InputBox onSendMessage={handleSendMessage} onTyping={handleTyping} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;