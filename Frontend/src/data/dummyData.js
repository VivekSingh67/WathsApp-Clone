export const currentUser = {
  id: 'me',
  name: 'Vivek Singh',
  avatar: 'https://ui-avatars.com/api/?name=Vivek+Singh&background=00a884&color=fff',
  status: 'Available',
};

export const chats = [
  {
    id: '1',
    name: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?u=alice',
    lastMessage: 'Hey, are we still meeting today?',
    time: '12:45 PM',
    unreadCount: 2,
    online: true,
  },
  {
    id: '2',
    name: 'Bob Smith',
    avatar: 'https://i.pravatar.cc/150?u=bob',
    lastMessage: 'The report is ready for review.',
    time: '11:20 AM',
    unreadCount: 0,
    online: false,
  },
  {
    id: '3',
    name: 'Tech Group',
    avatar: 'https://ui-avatars.com/api/?name=Tech+Group&background=25D366&color=fff',
    lastMessage: 'Charlie: I added the new feature.',
    time: '10:05 AM',
    unreadCount: 5,
    online: true,
    isGroup: true,
  },
  {
    id: '4',
    name: 'Design Team',
    avatar: 'https://ui-avatars.com/api/?name=Design+Team&background=075E54&color=fff',
    lastMessage: 'David: Check the latest UI mocks.',
    time: 'Yesterday',
    unreadCount: 0,
    online: false,
    isGroup: true,
  },
  {
    id: '5',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=john',
    lastMessage: 'See you later!',
    time: 'Yesterday',
    unreadCount: 0,
    online: true,
  },
  {
    id: '6',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=jane',
    lastMessage: 'Can you send me the file?',
    time: 'Monday',
    unreadCount: 1,
    online: false,
  }
];

export const messages = {
  '1': [
    { id: 1, sender: '1', text: 'Hi Vivek!', time: '12:30 PM', status: 'read' },
    { id: 2, sender: 'me', text: 'Hey Alice! Long time no see.', time: '12:31 PM', status: 'read' },
    { id: 3, sender: '1', text: 'Yeah, I know! I was wondering if you were free today?', time: '12:35 PM', status: 'read' },
    { id: 4, sender: '1', text: 'Hey, are we still meeting today?', time: '12:45 PM', status: 'delivered' },
  ],
  '2': [
    { id: 1, sender: '2', text: 'Good morning!', time: '09:00 AM', status: 'read' },
    { id: 2, sender: 'me', text: 'Morning Bob. Any updates?', time: '09:15 AM', status: 'read' },
    { id: 3, sender: '2', text: 'The report is ready for review.', time: '11:20 AM', status: 'read' },
  ],
  '3': [
    { id: 1, sender: '3', text: 'Welcome everyone!', time: '08:00 AM', status: 'read' },
    { id: 2, sender: 'me', text: 'Thanks!', time: '08:05 AM', status: 'read' },
  ],
};

export const statusUpdates = [
  {
    id: 'me',
    name: 'My Status',
    avatar: currentUser.avatar,
    time: 'Tap to add status update',
    isMe: true,
    media: [
      { id: 101, url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800', type: 'image' }
    ]
  },
  {
    id: '1',
    name: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?u=alice',
    time: '10 minutes ago',
    count: 3,
    media: [
      { id: 1, url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800', type: 'image' },
      { id: 2, url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800', type: 'image' },
      { id: 3, url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800', type: 'image' }
    ]
  },
  {
    id: '2',
    name: 'Bob Smith',
    avatar: 'https://i.pravatar.cc/150?u=bob',
    time: '2 hours ago',
    count: 1,
    media: [
      { id: 4, url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800', type: 'image' }
    ]
  },
  {
    id: '5',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=john',
    time: '5 hours ago',
    count: 2,
    media: [
      { id: 5, url: 'https://images.unsplash.com/photo-1433086566280-57820a5a9d4e?w=800', type: 'image' },
      { id: 6, url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', type: 'image' }
    ]
  },
  {
    id: '6',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=jane',
    time: 'Yesterday',
    count: 1,
    media: [
      { id: 7, url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800', type: 'image' }
    ]
  },
  {
    id: '7',
    name: 'Michael Scott',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    time: 'Yesterday',
    count: 5,
    media: [
      { id: 8, url: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=800', type: 'image' },
      { id: 9, url: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800', type: 'image' },
      { id: 10, url: 'https://images.unsplash.com/photo-1475924156735-5a1fa4466989?w=800', type: 'image' },
      { id: 11, url: 'https://images.unsplash.com/photo-1426604966148-b2ad55653b8e?w=800', type: 'image' },
      { id: 12, url: 'https://images.unsplash.com/photo-1443831968494-20ce66d2e08e?w=800', type: 'image' }
    ]
  }
];

export const calls = [
  {
    id: '1',
    name: 'Alice Johnson',
    avatar: 'https://i.pravatar.cc/150?u=alice',
    time: 'Today, 1:45 PM',
    type: 'video',
    missed: true,
    incoming: true,
  },
  {
    id: '2',
    name: 'Bob Smith',
    avatar: 'https://i.pravatar.cc/150?u=bob',
    time: 'Yesterday, 10:20 PM',
    type: 'audio',
    missed: false,
    incoming: false,
  },
  {
    id: '5',
    name: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?u=john',
    time: 'April 5, 8:15 PM',
    type: 'audio',
    missed: false,
    incoming: true,
  },
  {
    id: '6',
    name: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?u=jane',
    time: 'April 4, 11:30 AM',
    type: 'video',
    missed: false,
    incoming: false,
  },
  {
    id: '7',
    name: 'Michael Scott',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    time: 'April 3, 4:00 PM',
    type: 'audio',
    missed: true,
    incoming: true,
  }
];

export const contacts = [
  { id: '1', name: 'Alice Johnson', avatar: 'https://i.pravatar.cc/150?u=alice', status: 'Hey there! I am using WhatsApp.' },
  { id: '2', name: 'Bob Smith', avatar: 'https://i.pravatar.cc/150?u=bob', status: 'Available' },
  { id: '5', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?u=john', status: 'Urgent calls only' },
  { id: '6', name: 'Jane Smith', avatar: 'https://i.pravatar.cc/150?u=jane', status: 'At the gym' },
  { id: '7', name: 'Michael Scott', avatar: 'https://i.pravatar.cc/150?u=michael', status: 'Great Scott!' },
  { id: '8', name: 'Dwight Schrute', avatar: 'https://i.pravatar.cc/150?u=dwight', status: 'Assistant Regional Manager' },
  { id: '9', name: 'Jim Halpert', avatar: 'https://i.pravatar.cc/150?u=jim', status: 'Available' },
  { id: '10', name: 'Pam Beesly', avatar: 'https://i.pravatar.cc/150?u=pam', status: 'Art is life' },
  { id: '11', name: 'Ryan Howard', avatar: 'https://i.pravatar.cc/150?u=ryan', status: 'Busy' },
  { id: '12', name: 'Kelly Kapoor', avatar: 'https://i.pravatar.cc/150?u=kelly', status: 'OMG!' },
];
