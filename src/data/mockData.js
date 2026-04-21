export const mockUsers = [
  { 
    id: 1, 
    name: 'Sarah Chen', 
    avatar: '👩‍💼', 
    online: true, 
    lastSeen: 'now',
    lastMessage: 'That sounds great! 😊',
    unread: 2
  },
  { 
    id: 2, 
    name: 'John Developer', 
    avatar: '👨‍💻', 
    online: true, 
    lastSeen: 'now',
    lastMessage: 'Already did! Looks amazing 🚀',
    unread: 0
  },
  { 
    id: 3, 
    name: 'Emma Watson', 
    avatar: '👩‍🔬', 
    online: false, 
    lastSeen: '5 mins ago',
    lastMessage: 'See you soon!',
    unread: 1
  },
  { 
    id: 4, 
    name: 'Mike Johnson', 
    avatar: '👨‍🎨', 
    online: true, 
    lastSeen: 'now',
    lastMessage: 'The designs look incredible!',
    unread: 0
  },
  { 
    id: 5, 
    name: 'Lisa Anderson', 
    avatar: '👩‍⚕️', 
    online: false, 
    lastSeen: '2 hours ago',
    lastMessage: 'Thanks for your help!',
    unread: 0
  },
  { 
    id: 6, 
    name: 'David Smith', 
    avatar: '👨‍🏫', 
    online: true, 
    lastSeen: 'now',
    lastMessage: 'Let\'s catch up soon',
    unread: 3
  },
  { 
    id: 7, 
    name: 'Jessica Brown', 
    avatar: '👩‍🎓', 
    online: true, 
    lastSeen: 'now',
    lastMessage: 'Thanks for your help!',
    unread: 0
  },
  { 
    id: 8, 
    name: 'Robert Taylor', 
    avatar: '👨‍💼', 
    online: false, 
    lastSeen: '1 hour ago',
    lastMessage: 'Let\'s schedule a meeting',
    unread: 1
  },
];

export const mockConversations = {
  1: [
    { id: 1, sender: 'Sarah Chen', senderId: 1, message: 'Hey! How are you?', timestamp: new Date(Date.now() - 300000), isCurrentUser: false },
    { id: 2, sender: 'You', senderId: 'user', message: 'Hi Sarah! I\'m doing great! 😊', timestamp: new Date(Date.now() - 240000), isCurrentUser: true },
    { id: 3, sender: 'Sarah Chen', senderId: 1, message: 'That\'s awesome! Did you check the project?', timestamp: new Date(Date.now() - 180000), isCurrentUser: false },
    { id: 4, sender: 'You', senderId: 'user', message: 'Yes, I reviewed it. Looks perfect!', timestamp: new Date(Date.now() - 120000), isCurrentUser: true },
    { id: 5, sender: 'Sarah Chen', senderId: 1, message: 'That sounds great! 😊', timestamp: new Date(Date.now() - 60000), isCurrentUser: false },
  ],
  2: [
    { id: 1, sender: 'John Developer', senderId: 2, message: 'Hey, need help with the code?', timestamp: new Date(Date.now() - 400000), isCurrentUser: false },
    { id: 2, sender: 'You', senderId: 'user', message: 'Can you review my pull request?', timestamp: new Date(Date.now() - 300000), isCurrentUser: true },
    { id: 3, sender: 'John Developer', senderId: 2, message: 'Already did! Looks amazing 🚀', timestamp: new Date(Date.now() - 200000), isCurrentUser: false },
  ],
  3: [
    { id: 1, sender: 'Emma Watson', senderId: 3, message: 'Hi there!', timestamp: new Date(Date.now() - 7200000), isCurrentUser: false },
    { id: 2, sender: 'You', senderId: 'user', message: 'Hey! How\'s everything?', timestamp: new Date(Date.now() - 7100000), isCurrentUser: true },
    { id: 3, sender: 'Emma Watson', senderId: 3, message: 'See you soon!', timestamp: new Date(Date.now() - 100000), isCurrentUser: false },
  ],
  4: [
    { id: 1, sender: 'Mike Johnson', senderId: 4, message: 'The designs look incredible!', timestamp: new Date(Date.now() - 500000), isCurrentUser: false },
    { id: 2, sender: 'You', senderId: 'user', message: 'Thanks Mike! Glad you like them', timestamp: new Date(Date.now() - 450000), isCurrentUser: true },
  ],
  5: [
    { id: 1, sender: 'Lisa Anderson', senderId: 5, message: 'Thanks for your help!', timestamp: new Date(Date.now() - 7200000), isCurrentUser: false },
  ],
  6: [
    { id: 1, sender: 'David Smith', senderId: 6, message: 'Let\'s catch up soon', timestamp: new Date(Date.now() - 100000), isCurrentUser: false },
    { id: 2, sender: 'You', senderId: 'user', message: 'Definitely! This weekend?', timestamp: new Date(Date.now() - 50000), isCurrentUser: true },
  ],
  7: [
    { id: 1, sender: 'Jessica Brown', senderId: 7, message: 'Thanks for your help!', timestamp: new Date(Date.now() - 200000), isCurrentUser: false },
    { id: 2, sender: 'You', senderId: 'user', message: 'Anytime! Happy to help 😊', timestamp: new Date(Date.now() - 150000), isCurrentUser: true },
  ],
  8: [
    { id: 1, sender: 'Robert Taylor', senderId: 8, message: 'Let\'s schedule a meeting', timestamp: new Date(Date.now() - 3600000), isCurrentUser: false },
  ],
};