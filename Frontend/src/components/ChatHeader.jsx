import React, { useState, useRef, useEffect } from 'react';
import { EllipsisVertical, Video, Phone, ChevronDown, Search, ArrowLeft, X } from 'lucide-react';
import { useChat } from '../context/useChat';

const chatMenuOptions = [
  { id: 'contactInfo', label: 'Contact info' },
  { id: 'search', label: 'Search' },
  { id: 'selectMessages', label: 'Select messages' },
  { id: 'mute', label: 'Mute notifications' },
  { id: 'disappearing', label: 'Disappearing messages' },
  { id: 'addFavourites', label: 'Add to favourites' },
  { id: 'addList', label: 'Add to list' },
  { id: 'closeChat', label: 'Close chat' },
  { id: 'divider' },
  { id: 'report', label: 'Report' },
  { id: 'block', label: 'Block' },
  { id: 'clearChat', label: 'Clear chat' },
  { id: 'deleteChat', label: 'Delete chat', danger: true },
];

const ChatHeader = ({ chat, onBack, onDeleteChat, onOpenInfo }) => {
  const { isTyping, user, startCall } = useChat();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    const handleEsc = (e) => { 
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isMenuOpen]);

  const handleMenuClick = (id) => {
    if (id === 'deleteChat') onDeleteChat?.();
    if (id === 'contactInfo') onOpenInfo?.('contact');
    if (id === 'search') onOpenInfo?.('search');
    setIsMenuOpen(false);
  };

  return (
    <div className="flex items-center justify-between px-3 bg-[#f0f2f5] border-b border-wa-border z-[100] h-[60px] shrink-0">
      {/* User Info Area */}
      <div 
        className="flex items-center gap-3 cursor-pointer min-w-0 flex-1 h-full" 
        onClick={() => onOpenInfo?.('contact')}
      >
        <button
          onClick={(e) => { e.stopPropagation(); onBack(); }}
          className="md:hidden p-2 hover:bg-wa-hover rounded-full transition-colors text-wa-secondary"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
          <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col min-w-0">
          <h2 className="font-medium text-wa-primary text-[16px] truncate leading-tight">{chat.name}</h2>
          <span className="text-[13px] text-wa-secondary truncate leading-tight">
            {isTyping
              ? <span className="text-wa-green animate-pulse">typing...</span>
              : chat.online ? 'online' : 'click here for contact info'
            }
          </span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-0.5 shrink-0">
        <div className="flex items-center border border-wa-border rounded-full overflow-hidden mr-2">
            <button 
              onClick={() => {
                const targetUser = chat.users?.find(u => u._id !== user._id);
                console.log('Starting call to:', targetUser?._id);
                if (targetUser) startCall(targetUser._id, true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-wa-hover transition-colors text-wa-secondary border-r border-wa-border"
              title="Video Call"
            >
              <Video className="w-4 h-4" />
            </button>
            <button 
              onClick={() => {
                const targetUser = chat.users?.find(u => u._id !== user._id);
                console.log('Starting call to:', targetUser?._id);
                if (targetUser) startCall(targetUser._id, false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-wa-hover transition-colors text-wa-secondary"
              title="Voice Call"
            >
              <Phone className="w-4 h-4" />
            </button>
            <div className="w-px h-5 bg-wa-border" />
            <button className="px-2 py-1.5 hover:bg-wa-hover transition-colors text-wa-secondary">
              <ChevronDown className="w-4 h-4" />
            </button>
        </div>

        <button 
          onClick={() => onOpenInfo?.('search')}
          className="p-2 hover:bg-wa-hover rounded-full transition-colors text-wa-secondary"
        >
          <Search className="w-5 h-5" />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-wa-hover rounded-full transition-colors text-wa-secondary"
          >
            <EllipsisVertical className="w-5 h-5" />
          </button>

          {isMenuOpen && (
            <div
              className="absolute top-[42px] right-0 w-[220px] bg-white shadow-xl rounded-lg py-1 z-[200]"
              style={{ animation: 'menuFadeIn 0.15s ease-out' }}
            >
              {chatMenuOptions.map((opt, i) =>
                opt.id === 'divider' ? (
                  <div key={i} className="my-1 border-t border-wa-border" />
                ) : (
                  <button
                    key={opt.id}
                    onClick={() => handleMenuClick(opt.id)}
                    className={`w-full text-left px-5 py-2 text-[14.5px] transition-colors hover:bg-wa-hover ${
                      opt.danger ? 'text-red-500' : 'text-wa-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
