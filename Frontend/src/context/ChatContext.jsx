import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import io from 'socket.io-client';

const ENDPOINT = "http://localhost:5000"; // Assuming backend is on port 5000
var socket, selectedChatCompare;

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const userInfo = localStorage.getItem('wa_user');
    return userInfo ? JSON.parse(userInfo) : null;
  });

  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState({});
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false, title: '', message: '', onConfirm: null,
  });

  const [unreadCounts, setUnreadCounts] = useState({});

  useEffect(() => {
    if (user) {
      socket = io(ENDPOINT);
      socket.emit('setup', user);
      socket.on('connected', () => setSocketConnected(true));
      socket.on('typing', () => setIsTyping(true));
      socket.on('stop typing', () => setIsTyping(false));
    }
  }, [user]);

  // Fetch all chats for the logged in user
  const fetchChats = async () => {
    if (!user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/chats', config);
      
      // Transform incoming backend chat model to frontend expected model
      const mappedChats = data.map(chat => {
        const otherUser = chat.isGroupChat ? null : chat.users.find(u => u._id !== user._id);
        const defaultAvatar = 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg';
        const userAvatar = otherUser?.pic === defaultAvatar || !otherUser?.pic 
            ? `https://ui-avatars.com/api/?name=${encodeURIComponent(otherUser?.name || 'Contact')}&background=00a884&color=fff`
            : otherUser?.pic;
            
        return {
          id: chat._id,
          name: chat.isGroupChat ? chat.chatName : otherUser?.name,
          avatar: chat.isGroupChat ? 'https://cdn-icons-png.flaticon.com/512/615/615075.png' : userAvatar,
          lastMessage: chat.latestMessage ? chat.latestMessage.content : '',
          time: chat.latestMessage ? new Date(chat.latestMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
          unreadCount: unreadCounts[chat._id] || 0,
          isGroupChat: chat.isGroupChat,
          users: chat.users
        };
      });
      setChats(mappedChats);
    } catch (error) {
      console.log('Failed to fetch chats');
    }
  };

  useEffect(() => {
    fetchChats();
    // eslint-disable-next-line
  }, [user, unreadCounts]);

  // Fetch messages when a chat is selected
  const fetchMessages = async (chatId) => {
    if (!chatId || !user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get(`/api/messages/${chatId}`, config);
      
      const mappedMsgs = data.map(m => ({
        id: m._id,
        sender: m.sender._id === user._id ? 'me' : m.sender.name,
        text: m.content,
        time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read',
        type: 'text' // Polls/media logic needed to be matched with backend later
      }));
      setMessages(prev => ({ ...prev, [chatId]: mappedMsgs }));
      socket.emit('join chat', chatId);
      
      // Clear unread count when opening
      setUnreadCounts(prev => ({...prev, [chatId]: 0}));
      
      const openedChat = chats.find(c => c.id === chatId);
      if (openedChat && socket) {
         socket.emit('mark as read', { chatId: chatId, users: openedChat.users });
      }
    } catch (error) {
      console.log('Failed to load messages');
    }
  };

  useEffect(() => {
    if (selectedChatId) {
      const chat = chats.find(c => c.id === selectedChatId);
      setSelectedChat(chat);
      fetchMessages(selectedChatId);
      selectedChatCompare = selectedChatId;
    } else {
      selectedChatCompare = null;
    }
  }, [selectedChatId]);

  useEffect(() => {
    if (!socket) return;
    
    // Cleanup previous listener to avoid duplicates
    socket.off('message received');
    socket.off('messages read');
    
    socket.on('messages read', (readChatId) => {
      setMessages((prev) => {
        const chatMsgs = prev[readChatId] || [];
        const updatedMsgs = chatMsgs.map(m => m.status !== 'read' ? {...m, status: 'read'} : m);
        return { ...prev, [readChatId]: updatedMsgs };
      });
    });

    socket.on('message received', (newMessageReceived) => {
      const chatID = newMessageReceived.chat._id;
      
      const mappedMsg = {
        id: newMessageReceived._id,
        sender: newMessageReceived.sender.name,
        text: newMessageReceived.content,
        time: new Date(newMessageReceived.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read',
        type: 'text'
      };

      setMessages((prev) => ({
        ...prev,
        [chatID]: [...(prev[chatID] || []), mappedMsg]
      }));

      if (!selectedChatCompare || selectedChatCompare !== chatID) {
        // Increment unread count if the chat is not actively opened
        setUnreadCounts(prev => ({...prev, [chatID]: (prev[chatID] || 0) + 1}));
      } else {
        // We are currently in the chat so refresh the chats list only to show latest text
        fetchChats();
        // Emit mark as read immediately since we are seeing it live
        socket.emit('mark as read', { chatId: chatID, users: newMessageReceived.chat.users });
      }
    });
  }, [socket]); // We need to re-bind if socket changes, but in practice socket is stable here

  // Send Message API
  const sendMessage = async (chatId, text, type = 'text', content = null) => {
    if (!text || !chatId) return;
    socket.emit('stop typing', chatId);
    
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      // Optimistic update
      const tempId = `temp_${Date.now()}`;
      const tempMsg = {
        id: tempId,
        sender: 'me',
        text: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent',
        type: type
      };
      
      setMessages(prev => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), tempMsg]
      }));

      const { data } = await axios.post('/api/messages', {
        content: text,
        chatId: chatId
      }, config);
      
      socket.emit('new message', data);
      
      // Update with actual message ID from DB
      setMessages(prev => {
        const chatsMsgs = prev[chatId].filter(m => m.id !== tempId);
        return {
          ...prev,
          [chatId]: [...chatsMsgs, {
             id: data._id,
             sender: 'me',
             text: data.content,
             time: new Date(data.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
             status: 'sent',
             type: 'text'
          }]
        };
      });

      fetchChats(); // Update latest message in sidebar
    } catch (error) {
       console.log('Failed to send message');
    }
  };

  // Helper APIs for accessing/creating new chats
  const createOrFetchChat = async (targetUserId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post('/api/chats', { userId: targetUserId }, config);
      await fetchChats(); // Refresh
      setSelectedChatId(data._id);
    } catch (error) {
      console.log('Error creating chat');
    }
  };

  const showConfirm = useCallback((title, message, onConfirm) => {
    setConfirmDialog({ isOpen: true, title, message, onConfirm });
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  }, []);
  
  // Stubs for remaining local-only functionality gracefully degrading
  const globalSearchMessages = []; 
  const editMessage = () => {};
  const deleteMessage = () => {};
  const votePoll = () => {};
  const deleteChat = () => {}; // Could add API integration here if built in backend

  const filteredChats = useMemo(() => {
    const term = searchTerm.toLowerCase();
    if (!term) return chats;
    return chats.filter(chat => chat.name?.toLowerCase().includes(term));
  }, [chats, searchTerm]);

  const value = {
    user,
    setUser,
    chats: filteredChats,
    allChats: chats,
    messages,
    selectedChatId,
    setSelectedChatId,
    selectedChat,
    searchTerm,
    setSearchTerm,
    sendMessage,
    createOrFetchChat, // New exposed function
    editMessage,
    deleteMessage,
    deleteChat,
    setIsTyping,
    globalSearchMessages,
    votePoll,
    confirmDialog,
    showConfirm,
    closeConfirm
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => useContext(ChatContext);
