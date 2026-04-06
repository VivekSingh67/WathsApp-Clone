import React, { useState, useMemo } from 'react';
import SidebarHeader from './components/SidebarHeader';
import SearchBar from './components/SearchBar';
import ChatList from './components/ChatList';
import ChatHeader from './components/ChatHeader';
import MessageArea from './components/MessageArea';
import ChatInput from './components/ChatInput';
import EmptyState from './components/EmptyState';
import { chats as initialChats, messages as initialMessages } from './data/dummyData';

const App = () => {
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [chats, setChats] = useState(initialChats);
  const [messages, setMessages] = useState(initialMessages);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedChat = useMemo(() => 
    chats.find(c => c.id === selectedChatId), 
    [chats, selectedChatId]
  );

  const filteredChats = useMemo(() => 
    chats.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())), 
    [chats, searchTerm]
  );

  const handleSendMessage = (text) => {
    if (!selectedChatId) return;

    const newMessage = {
      id: Date.now(),
      sender: 'me',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => ({
      ...prev,
      [selectedChatId]: [...(prev[selectedChatId] || []), newMessage]
    }));

    // Update last message and move chat to top
    setChats(prev => {
      const chatIndex = prev.findIndex(c => c.id === selectedChatId);
      if (chatIndex === -1) return prev;
      
      const updatedChat = { 
        ...prev[chatIndex], 
        lastMessage: text, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        unreadCount: 0
      };
      
      const otherChats = prev.filter(c => c.id !== selectedChatId);
      return [updatedChat, ...otherChats];
    });
  };

  const handleChatSelect = (id) => {
    setSelectedChatId(id);
    // Clear unread count when chat is selected
    setChats(prev => prev.map(chat => 
      chat.id === id ? { ...chat, unreadCount: 0 } : chat
    ));
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-whatsapp-bg font-sans selection:bg-whatsapp-green selection:text-white antialiased">
      {/* Sidebar */}
      <div className={`flex-[0.3] min-w-[350px] max-w-[450px] flex flex-col border-r border-whatsapp-border h-full bg-white transition-all duration-300 ease-in-out ${selectedChatId ? 'hidden md:flex' : 'flex w-full'}`}>
        <SidebarHeader />
        <SearchBar onSearch={setSearchTerm} />
        <ChatList 
            chats={filteredChats} 
            selectedChatId={selectedChatId} 
            onChatSelect={handleChatSelect} 
        />
      </div>

      {/* Chat Area */}
      <div className={`flex-1 flex flex-col h-full bg-[#f0f2f5] transition-all duration-300 ease-in-out ${!selectedChatId ? 'hidden md:flex' : 'flex w-full'}`}>
        {selectedChat ? (
          <div className="flex flex-col h-full relative">
            <ChatHeader chat={selectedChat} />
            <MessageArea messages={messages[selectedChatId] || []} />
            <ChatInput onSendMessage={handleSendMessage} />
            
            {/* Mobile Back Button */}
            <button 
              onClick={() => setSelectedChatId(null)}
              className="md:hidden absolute top-[14px] left-4 z-50 p-1.5 bg-black/5 hover:bg-black/10 rounded-full text-whatsapp-secondary transition-all active:scale-90"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            </button>
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
      
      {/* Mobile Top Bar Emulation (only visible if needed) */}
      <div className="md:hidden fixed bottom-4 right-4 z-50">
          <div className="bg-whatsapp-green text-white p-4 rounded-full shadow-2xl cursor-pointer hover:bg-whatsapp-light transition-all active:scale-95">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-plus"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="12" y1="7" x2="12" y2="13"/></svg>
          </div>
      </div>
    </div>
  );
};

export default App;
