import React, { useState, useMemo } from 'react';
import { X, Search, Calendar, ChevronRight, ChevronUp, ChevronDown, Lock, Star, Bell, Timer, Image as ImageIcon } from 'lucide-react';
import { useChat } from '../context/ChatContext';

const ChatInfoPanel = ({ chat, type, onClose }) => {
  const { messages, chatSearchTerm, setChatSearchTerm } = useChat();
  const chatMessages = messages[chat.id] || [];

  const filteredResults = useMemo(() => {
    if (!chatSearchTerm.trim() || type !== 'search') return [];
    return chatMessages.filter(m => 
      m.text.toLowerCase().includes(chatSearchTerm.toLowerCase())
    ).reverse(); // Newest search results first
  }, [chatMessages, chatSearchTerm, type]);

  return (
    <div className="w-[400px] h-full bg-white border-l border-wa-border flex flex-col z-[150] animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="h-[60px] flex items-center px-5 bg-[#f0f2f5] border-b border-wa-border shrink-0">
        <button onClick={onClose} className="p-2 hover:bg-wa-hover rounded-full mr-4 text-wa-secondary">
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-[16px] font-medium text-wa-primary">
          {type === 'search' ? 'Search messages' : 'Contact info'}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#f0f2f5]">
        {type === 'search' ? (
          <div className="flex flex-col">
            {/* Search Input Area */}
            <div className="p-4 bg-white border-b border-wa-border">
                <div className="flex items-center gap-2">
                    <div className="flex-1 flex items-center gap-2 bg-[#f0f2f5] rounded-lg px-3 py-1.5 focus-within:bg-white border focus-within:border-wa-green transition-all">
                        <Search className="w-4 h-4 text-wa-secondary" />
                        <input 
                            type="text" 
                            placeholder="Search..."
                            className="bg-transparent border-none outline-none text-[14px] w-full"
                            value={chatSearchTerm}
                            onChange={(e) => setChatSearchTerm(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <button className="p-2 hover:bg-wa-hover rounded-full text-wa-secondary transition-colors" title="Search by date">
                        <Calendar className="w-5 h-5" />
                    </button>
                </div>
                {chatSearchTerm ? (
                    <div className="flex items-center justify-between mt-4 px-1">
                        <span className="text-[13px] text-wa-secondary">{filteredResults.length} matches found</span>
                        <div className="flex gap-1.5">
                            <button className="p-1 hover:bg-wa-hover rounded-full text-wa-secondary transition-colors disabled:opacity-30" disabled={filteredResults.length === 0}>
                                <ChevronUp className="w-5 h-5" />
                            </button>
                            <button className="p-1 hover:bg-wa-hover rounded-full text-wa-secondary transition-colors disabled:opacity-30" disabled={filteredResults.length === 0}>
                                <ChevronDown className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ) : (
                    <p className="text-[13px] text-wa-secondary mt-4 text-center">
                        Search for messages with {chat.name}
                    </p>
                )}
            </div>

            {/* Results */}
            <div className="flex flex-col">
                {chatSearchTerm && filteredResults.length > 0 ? (
                    filteredResults.map((msg, i) => (
                        <div 
                            key={msg.id} 
                            className="p-4 bg-white border-b border-wa-border hover:bg-wa-hover cursor-pointer transition-colors"
                        >
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[13px] text-wa-secondary">{msg.time}</span>
                            </div>
                            <p className="text-[14px] text-wa-primary line-clamp-2">
                                {msg.text}
                            </p>
                        </div>
                    ))
                ) : chatSearchTerm ? (
                    <div className="p-10 text-center text-wa-secondary">
                        <span className="text-[14px]">No messages found</span>
                    </div>
                ) : null}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2 pb-10">
            {/* Profile Section */}
            <div className="bg-white flex flex-col items-center py-8 px-6 shadow-sm">
                <div className="w-48 h-48 rounded-full overflow-hidden mb-4 shadow-md">
                    <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                </div>
                <h1 className="text-[22px] text-wa-primary font-normal">{chat.name}</h1>
                <p className="text-wa-secondary mt-1">{chat.online ? 'Online' : 'Last seen today'}</p>
            </div>

            {/* About Section */}
            <div className="bg-white p-4 shadow-sm">
                <h3 className="text-[14px] text-wa-secondary mb-2">About</h3>
                <p className="text-[16px] text-wa-primary">Hey there! I am using WhatsApp.</p>
            </div>

            {/* Media Section */}
            <div className="bg-white p-4 shadow-sm flex items-center justify-between cursor-pointer hover:bg-wa-hover">
                <div className="flex items-center gap-3">
                    <ImageIcon className="w-5 h-5 text-wa-secondary" />
                    <span className="text-wa-primary">Media, links and docs</span>
                </div>
                <div className="flex items-center gap-1 text-wa-secondary">
                    <span className="text-[14px]">0</span>
                    <ChevronRight className="w-4 h-4" />
                </div>
            </div>

            {/* Common Options */}
            <div className="bg-white shadow-sm">
                <OptionItem icon={<Star className="w-5 h-5" />} label="Starred messages" />
                <OptionItem icon={<Bell className="w-5 h-5" />} label="Mute notifications" hasToggle />
                <OptionItem icon={<Timer className="w-5 h-5" />} label="Disappearing messages" value="Off" />
                <OptionItem icon={<Lock className="w-5 h-5" />} label="Encryption" value="Messages are end-to-end encrypted." subText />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const OptionItem = ({ icon, label, hasToggle, value, subText }) => (
  <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-wa-hover border-b border-wa-border/50 last:border-none">
    <div className="flex items-center gap-4 min-w-0">
        <span className="text-wa-secondary">{icon}</span>
        <div className="flex flex-col min-w-0">
            <span className="text-wa-primary truncate">{label}</span>
            {subText && <span className="text-[13px] text-wa-secondary opacity-80 leading-tight mt-0.5">{value}</span>}
        </div>
    </div>
    <div className="flex items-center gap-2 text-wa-secondary">
        {!subText && value && <span className="text-[14px]">{value}</span>}
        {hasToggle ? (
            <div className="w-8 h-4 bg-gray-200 rounded-full relative">
                <div className="absolute left-1 top-0.5 w-3 h-3 bg-white rounded-full"></div>
            </div>
        ) : (
            <ChevronRight className="w-4 h-4" />
        )}
    </div>
  </div>
);

export default ChatInfoPanel;
