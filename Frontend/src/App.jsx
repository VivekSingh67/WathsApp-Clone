import React, { useState } from 'react';
import SideNav from './components/SideNav';
import ChatList from './components/ChatList';
import ChatHeader from './components/ChatHeader';
import MessageArea from './components/MessageArea';
import ChatInput from './components/ChatInput';
import EmptyState from './components/EmptyState';
import MoreMenu from './components/MoreMenu';
import NewChatPanel from './components/NewChatPanel';
import StatusViewer from './components/StatusViewer';
import ConfirmModal from './components/ConfirmModal';
import ChatInfoPanel from './components/ChatInfoPanel';
import PollModal from './components/PollModal';
import { ChatProvider, useChat } from './context/ChatContext';
import { MoreVertical, Search, ChevronDown, SquarePen, CheckCheck, Phone, Video, ArrowUpRight, ArrowDownLeft, Trash2, ArrowLeft } from 'lucide-react';
import { statusUpdates, calls } from './data/dummyData';

const WhatsAppContent = () => {
  const [activeNavTab, setActiveNavTab] = useState('chats');
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isNewChatPanelOpen, setIsNewChatPanelOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [infoPanel, setInfoPanel] = useState({ isOpen: false, type: 'contact' });
  const [isPollModalOpen, setIsPollModalOpen] = useState(false);

    const { 
    chats, 
    messages, 
    selectedChatId, 
    setSelectedChatId, 
    selectedChat, 
    searchTerm, 
    setSearchTerm,
    globalSearchMessages,
    sendMessage,
    deleteChat,
    confirmDialog,
    closeConfirm
  } = useChat();

  const handleChatSelect = (id) => {
    setSelectedChatId(id);
    setActiveNavTab('chats');
  };

  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === highlight.toLowerCase() 
            ? <mark key={i} className="bg-yellow-200 text-black rounded-sm px-0.5">{part}</mark> 
            : part
        )}
      </span>
    );
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-wa-bg font-sans antialiased">
      {/* 1. Narrow Navigation Sidebar - always visible */}
      <SideNav activeTab={activeNavTab} onTabChange={setActiveNavTab} />

      {/* 2. List Sidebar - fixed width, always shown */}
      <div className="flex flex-col border-r border-wa-border h-full bg-white relative overflow-hidden" style={{ width: 390, minWidth: 300, maxWidth: 420, flexShrink: 0 }}>
        
        {/* Sliding Panels (like New Chat) */}
        <NewChatPanel 
          isOpen={isNewChatPanelOpen} 
          onClose={() => setIsNewChatPanelOpen(false)} 
        />

        {/* Sidebar Header */}
        <div className="px-4 pt-3 pb-2 flex justify-between items-center bg-white z-20">
          <h1 className="text-xl font-bold text-wa-primary capitalize">{activeNavTab}</h1>
          <div className="flex gap-0.5">
            {activeNavTab === 'chats' && (
              <button
                className="p-2 hover:bg-wa-hover rounded-full transition-colors text-wa-secondary"
                onClick={() => setIsNewChatPanelOpen(true)}
                title="New Chat"
              >
                <SquarePen className="w-5 h-5" />
              </button>
            )}
            <div className="relative">
              <button
                className="p-2 hover:bg-wa-hover rounded-full transition-colors text-wa-secondary"
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                title="More"
              >
                <MoreVertical className="w-5 h-5" />
              </button>
              <MoreMenu isOpen={isMoreMenuOpen} onClose={() => setIsMoreMenuOpen(false)} />
            </div>
          </div>
        </div>

        {/* Sidebar Search Bar */}
        <div className="px-3 pb-2 bg-white z-20">
          <div className="flex items-center gap-2">
            <div className={`flex-1 flex items-center gap-3 rounded-lg px-3 h-[35px] transition-all ${searchTerm ? 'bg-white border-b border-wa-green' : 'bg-[#f0f2f5]'}`}>
              {searchTerm ? (
                <button onClick={() => setSearchTerm('')} className="text-wa-green animate-in spin-in-90 duration-300">
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <Search className="w-4 h-4 text-wa-secondary shrink-0" />
              )}
              <input
                type="text"
                placeholder="Search or start new chat"
                className="flex-1 bg-transparent border-none outline-none text-[14px] text-wa-primary placeholder:text-wa-secondary"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {!searchTerm && (
              <button className="p-1 hover:bg-wa-hover rounded-full text-wa-secondary transition-colors" title="Filter chats">
                 <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M10 18.1h4v-2h-4v2zm-7-12v2h18v-2H3zm3 7h12v-2H6v2z"></path></svg>
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs - only for chats */}
        {activeNavTab === 'chats' && (
          <div className="flex items-center gap-2 px-3 pb-2 bg-white overflow-x-auto scrollbar-none z-20">
            {['All', 'Unread', 'Favourites'].map((tab) => (
              <button
                key={tab}
                className={`px-3 py-1 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                  tab === 'All'
                    ? 'bg-[#d9fdd3] text-[#008069]'
                    : 'bg-[#f0f2f5] text-wa-secondary hover:bg-wa-hover'
                }`}
              >
                {tab}
              </button>
            ))}
            <button className="p-1 hover:bg-wa-hover rounded-full text-wa-secondary transition-colors">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
        
        <div className="flex-1 overflow-y-auto bg-white relative scroll-smooth custom-scrollbar">
           {/* Doodle Background for Sidebar */}
           <div className="absolute inset-0 whatsapp-chat-bg opacity-[0.06] pointer-events-none"></div>
           
           <div className="relative z-10">
             {activeNavTab === 'chats' ? (
               searchTerm ? (
                  <div className="flex flex-col">
                      {/* Chats Section */}
                      {chats.length > 0 && (
                          <>
                              <div className="px-4 py-3 bg-transparent">
                                  <span className="text-[13px] font-semibold text-wa-green uppercase">Chats</span>
                              </div>
                              <ChatList 
                                  chats={chats} 
                                  selectedChatId={selectedChatId} 
                                  onChatSelect={handleChatSelect} 
                              />
                          </>
                      )}

                      {/* Messages Section */}
                      {globalSearchMessages.length > 0 && (
                          <>
                              <div className="px-4 py-3 bg-transparent mt-2">
                                  <span className="text-[13px] font-semibold text-wa-green uppercase">Messages</span>
                              </div>
                              {globalSearchMessages.map((result, idx) => (
                                  <div 
                                      key={`msg-${idx}`}
                                      onClick={() => handleChatSelect(result.chatId)}
                                      className="flex px-4 py-3 hover:bg-wa-hover cursor-pointer items-center border-b border-wa-border/50"
                                  >
                                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                                          <img src={result.avatar} alt={result.chatName} className="w-full h-full object-cover" />
                                      </div>
                                      <div className="ml-4 flex-1 min-w-0">
                                          <div className="flex justify-between items-center mb-0.5">
                                              <h3 className="text-[16px] font-medium text-wa-primary truncate">{result.chatName}</h3>
                                              <span className="text-[12px] text-wa-secondary">{result.message.time}</span>
                                          </div>
                                          <p className="text-[14px] text-wa-secondary truncate">
                                              {getHighlightedText(result.message.text, searchTerm)}
                                          </p>
                                      </div>
                                  </div>
                              ))}
                          </>
                      )}

                      {chats.length === 0 && globalSearchMessages.length === 0 && (
                          <div className="flex flex-col items-center justify-center p-10 text-center">
                              <Search className="w-12 h-12 text-wa-secondary opacity-20 mb-4" />
                              <p className="text-[14px] text-wa-secondary">No results found for "{searchTerm}"</p>
                          </div>
                      )}
                  </div>
               ) : (
                  <ChatList 
                    chats={chats} 
                    selectedChatId={selectedChatId} 
                    onChatSelect={handleChatSelect} 
                  />
               )
             ) : activeNavTab === 'status' ? (
                <div className="flex flex-col overflow-y-auto">
                  <div className="px-4 py-3 pb-1">
                    <span className="text-[13px] font-semibold text-wa-green uppercase">Recent</span>
                  </div>
                  {statusUpdates.map((status) => (
                    <div 
                      key={status.id} 
                      onClick={() => setSelectedStatus(status)}
                      className="flex px-4 py-3 hover:bg-wa-hover cursor-pointer items-center transition-colors"
                    >
                       <div className={`w-[52px] h-[52px] rounded-full p-[2px] shrink-0 ${status.isMe ? 'border-none' : 'border-2 border-[#00a884]'}`}>
                         <img src={status.avatar} className="w-full h-full rounded-full object-cover border border-white" alt={status.name} />
                       </div>
                       <div className="ml-4 flex-1 border-b border-wa-border/50 pb-3 h-full flex flex-col justify-center">
                          <h3 className="text-[17px] font-medium text-wa-primary leading-tight">{status.name}</h3>
                          <p className="text-[14px] text-wa-secondary leading-tight mt-1">{status.time}</p>
                       </div>
                    </div>
                  ))}
                </div>
              ) : activeNavTab === 'calls' ? (
                <div className="flex flex-col">
                  {calls.map((call) => (
                    <div key={call.id} className="flex px-4 py-3 hover:bg-wa-hover cursor-pointer items-center">
                       <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                         <img src={call.avatar} className="w-full h-full object-cover" alt={call.name} />
                       </div>
                       <div className="ml-4 flex-1 min-w-0">
                          <h3 className="text-[17px] font-medium text-wa-primary truncate">{call.name}</h3>
                          <p className="text-[14px] text-wa-secondary flex items-center gap-1.5">
                             {call.incoming ? (
                               <ArrowDownLeft className={`w-3.5 h-3.5 ${call.missed ? 'text-red-500' : 'text-wa-green'}`} />
                             ) : (
                               <ArrowUpRight className="w-3.5 h-3.5 text-wa-green" />
                             )}
                             <span className="truncate">{call.time}</span>
                          </p>
                       </div>
                       <div className="text-wa-green ml-2">
                          {call.type === 'video' ? <Video className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
                       </div>
                    </div>
                  ))}
                </div>
             ) : null}
           </div>
        </div>
      </div>

      {/* 3. Main Content Area */}
      <div className={`flex-1 flex flex-col h-full bg-wa-panel transition-all duration-300 ease-in-out ${!selectedChatId ? 'hidden md:flex' : 'flex w-full'}`}>
        {selectedChat ? (
          <div className="flex flex-col h-full relative">
            <ChatHeader 
              chat={selectedChat} 
              onBack={() => setSelectedChatId(null)} 
              onDeleteChat={() => deleteChat(selectedChatId)}
              onOpenInfo={(type) => setInfoPanel({ isOpen: true, type })}
            />
            <div className="flex-1 flex overflow-hidden">
              <div className="flex-1 relative flex flex-col overflow-hidden">
                <div className="absolute inset-0 whatsapp-chat-bg bg-[#efeae2]"></div>
                <MessageArea messages={messages[selectedChatId] || []} chatId={selectedChatId} />
                <ChatInput 
                  chatId={selectedChatId} 
                  onOpenPoll={() => setIsPollModalOpen(true)}
                />
              </div>
              
              {infoPanel.isOpen && (
                <ChatInfoPanel 
                  chat={selectedChat} 
                  type={infoPanel.type} 
                  onClose={() => setInfoPanel({ ...infoPanel, isOpen: false })} 
                />
              )}
            </div>
          </div>
        ) : (
          <EmptyState />
        )}
       {/* 4. Status Viewer Overlay */}
       {selectedStatus && (
         <StatusViewer 
           status={selectedStatus} 
           onClose={() => setSelectedStatus(null)} 
         />
       )}

       {/* 5. Custom Confirmation Modal */}
        <ConfirmModal 
           isOpen={confirmDialog.isOpen}
           title={confirmDialog.title}
           message={confirmDialog.message}
           onConfirm={confirmDialog.onConfirm}
           onCancel={closeConfirm}
        />

        {/* 6. Poll Modal */}
        <PollModal 
          isOpen={isPollModalOpen}
          onClose={() => setIsPollModalOpen(false)}
          onSend={(pollData) => sendMessage(selectedChatId, pollData.question, 'poll', pollData)}
        />
      </div>
    </div>
  );
};

import AuthPage from './pages/AuthPage';

const MainContent = () => {
  const { user } = useChat();
  return user ? <WhatsAppContent /> : <AuthPage />;
};

const App = () => (
  <ChatProvider>
    <MainContent />
  </ChatProvider>
);

export default App;
