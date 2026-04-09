import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { chats as initialChats, messages as initialMessages } from '../data/dummyData';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  // Try to load from localStorage first
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('wa_chats');
    return saved ? JSON.parse(saved) : initialChats;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('wa_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  const [selectedChatId, setSelectedChatId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatSearchTerm, setChatSearchTerm] = useState('');
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: null,
  });

  const showConfirm = useCallback((title, message, onConfirm) => {
    setConfirmDialog({
      isOpen: true,
      title,
      message,
      onConfirm,
    });
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirmDialog(prev => ({ ...prev, isOpen: false }));
  }, []);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('wa_chats', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem('wa_messages', JSON.stringify(messages));
  }, [messages]);

  // Selected Chat Object
  const selectedChat = useMemo(() => 
    chats.find(c => c.id === selectedChatId), 
    [chats, selectedChatId]
  );

  // Sorted Chats (Latest message first)
  const sortedChats = useMemo(() => {
    return [...chats].sort((a, b) => {
      // Comparison logic: you'd ideally use real timestamps here
      // For now, let's assume we update a 'timestamp' property
      return (b.timestamp || 0) - (a.timestamp || 0);
    });
  }, [chats]);

  // Filtered Chats
  const filteredChats = useMemo(() => {
    const term = searchTerm.toLowerCase();
    if (!term) return sortedChats;
    
    return sortedChats.filter(chat => 
      chat.name.toLowerCase().includes(term) || 
      chat.lastMessage.toLowerCase().includes(term)
    );
  }, [sortedChats, searchTerm]);

  const globalSearchMessages = useMemo(() => {
    const term = searchTerm.toLowerCase();
    if (!term || term.length < 2) return [];
    
    const results = [];
    Object.keys(messages).forEach(chatId => {
        const chat = chats.find(c => c.id === parseInt(chatId));
        if (!chat) return;

        messages[chatId].forEach(msg => {
            if (msg.text.toLowerCase().includes(term)) {
                results.push({
                    chatId: parseInt(chatId),
                    chatName: chat.name,
                    avatar: chat.avatar,
                    message: msg
                });
            }
        });
    });
    return results.sort((a, b) => b.message.id - a.message.id); // Newest first
  }, [chats, messages, searchTerm]);

  // Functionality: Send Message
  const sendMessage = useCallback((chatId, text, type = 'text', content = null) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const timestamp = Date.now();
    
    const newMessage = {
      id: `msg_${timestamp}`,
      sender: 'me',
      text: type === 'text' ? text : (type === 'image' ? '📷 Photo' : (type === 'document' ? '📄 Document' : '📊 Poll')),
      time,
      timestamp,
      status: 'sent',
      type,
      content: content || text
    };

    // Update Messages
    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), newMessage]
    }));

    // Update Chat List (Preview and Sorting)
    setChats(prev => {
      const updated = prev.map(chat => {
        if (chat.id === chatId) {
          return {
            ...chat,
            lastMessage: text,
            time,
            timestamp,
            unreadCount: 0
          };
        }
        return chat;
      });
      return updated;
    });

    // Mock Delivery/Read Status
    setTimeout(() => {
        updateMessageStatus(chatId, newMessage.id, 'delivered');
    }, 1500);
    setTimeout(() => {
        updateMessageStatus(chatId, newMessage.id, 'read');
    }, 3000);
  }, []);

  const updateMessageStatus = (chatId, msgId, status) => {
    setMessages(prev => {
      const chatMsgs = prev[chatId] || [];
      const updatedMsgs = chatMsgs.map(msg => 
        msg.id === msgId ? { ...msg, status } : msg
      );
      return { ...prev, [chatId]: updatedMsgs };
    });
  };

  // Functionality: Edit Message
  const editMessage = useCallback((chatId, msgId, newText) => {
    setMessages(prev => {
      const chatMsgs = prev[chatId] || [];
      const updatedMsgs = chatMsgs.map(msg => 
        msg.id === msgId ? { ...msg, text: newText, edited: true } : msg
      );
      return { ...prev, [chatId]: updatedMsgs };
    });

    // Update Chat Preview if it was the last message
    setChats(prev => prev.map(chat => {
       if (chat.id === chatId) {
          // Find the last message
          return { ...chat, lastMessage: newText };
       }
       return chat;
    }));
  }, []);

  // Functionality: Delete Message
  const deleteMessage = useCallback((chatId, msgId) => {
    setMessages(prev => {
      const chatMsgs = prev[chatId] || [];
      const filtered = chatMsgs.filter(msg => msg.id !== msgId);
      return { ...prev, [chatId]: filtered };
    });

    // Update Chat Preview if needed
    setChats(prev => prev.map(chat => {
        if (chat.id === chatId) {
            const chatMsgs = messages[chatId] || [];
            const remaining = chatMsgs.filter(m => m.id !== msgId);
            const last = remaining[remaining.length - 1];
            return {
                ...chat,
                lastMessage: last ? last.text : 'Message deleted',
            };
        }
        return chat;
    }));
  }, [messages]);

  // Functionality: Vote on Poll
  const votePoll = useCallback((chatId, msgId, optionIdx) => {
    setMessages(prev => {
      const chatMsgs = prev[chatId] || [];
      const updatedMsgs = chatMsgs.map(msg => {
        if (msg.id === msgId && msg.type === 'poll') {
          const newPoll = { ...msg.content };
          const option = newPoll.options[optionIdx];
          
          if (option.votes.includes('me')) {
            option.votes = option.votes.filter(v => v !== 'me');
          } else {
            if (!newPoll.allowMultiple) {
              newPoll.options = newPoll.options.map(opt => ({
                ...opt,
                votes: opt.votes.filter(v => v !== 'me')
              }));
              newPoll.options[optionIdx].votes.push('me');
            } else {
              option.votes.push('me');
            }
          }
          return { ...msg, content: newPoll };
        }
        return msg;
      });
      return { ...prev, [chatId]: updatedMsgs };
    });
  }, []);

  // Functionality: Delete Chat
  const deleteChat = useCallback((chatId) => {
    showConfirm(
      "Delete this chat?",
      "Are you sure you want to delete this chat?",
      () => {
        setChats(prev => prev.filter(c => c.id !== chatId));
        setMessages(prev => {
            const newMsgs = { ...prev };
            delete newMsgs[chatId];
            return newMsgs;
        });
        if (selectedChatId === chatId) setSelectedChatId(null);
      }
    );
  }, [selectedChatId, showConfirm]);

  const value = {
    chats: filteredChats,
    allChats: chats,
    messages,
    selectedChatId,
    setSelectedChatId,
    selectedChat,
    searchTerm,
    setSearchTerm,
    sendMessage,
    editMessage,
    deleteMessage,
    deleteChat,
    setIsTyping,
    chatSearchTerm,
    setChatSearchTerm,
    globalSearchMessages,
    votePoll,
    confirmDialog,
    showConfirm,
    closeConfirm
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => useContext(ChatContext);
