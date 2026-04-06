import userImg from '../assets/user.png';
import contact1Img from '../assets/contact1.png';
import contact2Img from '../assets/contact2.png';

export const currentUser = {
  id: 'me',
  name: 'Vivek Singh',
  avatar: userImg,
};

export const chats = [
  {
    id: '1',
    name: 'Alice Johnson',
    avatar: contact1Img,
    lastMessage: 'Hey, are we still meeting today?',
    time: '12:45 PM',
    unreadCount: 2,
    online: true,
  },
  {
    id: '2',
    name: 'Bob Smith',
    avatar: contact2Img,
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
  },
  {
    id: '4',
    name: 'Design Team',
    avatar: 'https://ui-avatars.com/api/?name=Design+Team&background=075E54&color=fff',
    lastMessage: 'David: Check the latest UI mocks.',
    time: 'Yesterday',
    unreadCount: 0,
    online: false,
  },
];

export const messages = {
  '1': [
    { id: 1, sender: '1', text: 'Hi Vivek!', time: '12:30 PM' },
    { id: 2, sender: 'me', text: 'Hey Alice! Long time no see.', time: '12:31 PM' },
    { id: 3, sender: '1', text: 'Yeah, I know! I was wondering if you were free today?', time: '12:35 PM' },
    { id: 4, sender: '1', text: 'Hey, are we still meeting today?', time: '12:45 PM' },
  ],
  '2': [
    { id: 1, sender: '2', text: 'Good morning!', time: '09:00 AM' },
    { id: 2, sender: 'me', text: 'Morning Bob. Any updates?', time: '09:15 AM' },
    { id: 3, sender: '2', text: 'The report is ready for review.', time: '11:20 AM' },
  ],
  '3': [
    { id: 1, sender: '3', text: 'Welcome everyone!', time: '08:00 AM' },
    { id: 2, sender: 'me', text: 'Thanks!', time: '08:05 AM' },
  ],
};
