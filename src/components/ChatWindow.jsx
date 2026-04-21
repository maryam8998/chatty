import { useState, useEffect } from 'react';
import Header from './Header';
import MessageList from './MessageList';
import InputBox from './InputBox';

export default function ChatWindow({ selectedUser, conversations, onBack }) {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (selectedUser && conversations[selectedUser.id]) {
      setMessages(conversations[selectedUser.id]);
      setIsTyping(false);
    }
  }, [selectedUser, conversations]);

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
    <div className="hidden md:flex md:flex-1 flex-col h-full bg-gradient-to-b from-primary to-secondary chat-slide-in">
      <Header selectedUser={selectedUser} onBack={onBack} />
      <MessageList messages={messages} selectedUser={selectedUser} isTyping={isTyping} />
      <InputBox onSendMessage={handleSendMessage} onTyping={handleTyping} />
    </div>
  );
}