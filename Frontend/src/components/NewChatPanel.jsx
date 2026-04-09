import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, X, Grid3X3 } from 'lucide-react';
import { contacts } from '../data/dummyData';
import { useChat } from '../context/ChatContext';

const quickOptions = [
  {
    id: 'group',
    label: 'New group',
    bgColor: 'bg-[#00a884]',
    icon: (
      <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'New contact',
    bgColor: 'bg-[#00a884]',
    icon: (
      <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
        <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V8H4v2H2v2h2v2h2v-2h2v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    ),
  },
  {
    id: 'community',
    label: 'New community',
    bgColor: 'bg-[#00a884]',
    icon: (
      <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
        <path d="M4 6h2v12H4zm14 0h2v12h-2zM9 11h6v2H9z"/>
      </svg>
    ),
  },
];

const NewChatPanel = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { setSelectedChatId, chats } = useChat();

  const filteredContacts = useMemo(() => {
    if (!searchTerm.trim()) return contacts;
    return contacts.filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const groupedContacts = useMemo(() => {
    const groups = {};
    filteredContacts.forEach(contact => {
      const first = contact.name[0].toUpperCase();
      const letter = /[A-Z]/.test(first) ? first : '#';
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(contact);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filteredContacts]);

  const handleSelectContact = (contact) => {
    const existingChat = chats.find(c => c.name === contact.name);
    setSelectedChatId(existingChat ? existingChat.id : contact.id);
    setSearchTerm('');
    onClose();
  };

  const handleClose = () => {
    setSearchTerm('');
    onClose();
  };

  return (
    <div
      className={`absolute inset-0 bg-white z-[150] flex flex-col overflow-hidden transition-transform duration-300 ease-out ${
        isOpen ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3 bg-white shrink-0">
        <div className="flex items-center gap-5">
          <button
            onClick={handleClose}
            className="p-1.5 hover:bg-wa-hover rounded-full transition-colors text-wa-secondary"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[19px] font-medium text-wa-primary">New chat</h1>
        </div>
        <button className="p-1.5 hover:bg-wa-hover rounded-full text-wa-secondary transition-colors">
          <Grid3X3 className="w-5 h-5" />
        </button>
      </div>

      {/* Search Bar - outlined pill style */}
      <div className="px-4 pb-3 shrink-0">
        <div className="flex items-center gap-2 border border-wa-border focus-within:border-wa-green rounded-full px-3 py-1.5 bg-white transition-colors">
          <Search className="w-4 h-4 text-wa-secondary shrink-0" />
          <input
            type="text"
            placeholder="Search name or number"
            className="flex-1 bg-transparent border-none outline-none text-[14px] text-wa-primary placeholder:text-wa-secondary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus={isOpen}
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')}>
              <X className="w-4 h-4 text-wa-secondary hover:text-wa-primary transition-colors" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {/* Quick Options */}
        {!searchTerm && (
          <div className="mb-2">
            {quickOptions.map((opt) => (
              <div
                key={opt.id}
                className="flex items-center gap-4 px-4 py-3 hover:bg-wa-hover cursor-pointer transition-colors"
              >
                <div className={`w-12 h-12 rounded-full ${opt.bgColor} flex items-center justify-center shrink-0 shadow-sm`}>
                  {opt.icon}
                </div>
                <span className="text-[17px] text-wa-primary">{opt.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Self Chat */}
        {!searchTerm && (
          <div className="flex items-center gap-4 px-4 py-3 hover:bg-wa-hover cursor-pointer transition-colors mb-1">
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
              <img src="https://ui-avatars.com/api/?name=Vivek+Singh&background=00a884&color=fff" alt="You" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-[17px] text-wa-primary">Vivek Singh (You)</h3>
              <p className="text-[13px] text-wa-secondary">Message yourself</p>
            </div>
          </div>
        )}

        {/* Alphabetical Groups */}
        {groupedContacts.map(([letter, group]) => (
          <div key={letter}>
            <div className="px-4 py-1">
              <span className="text-[13px] font-semibold text-wa-green">{letter}</span>
            </div>
            {group.map((contact) => (
              <div
                key={contact.id}
                onClick={() => handleSelectContact(contact)}
                className="flex items-center gap-4 px-4 py-2.5 hover:bg-wa-hover cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                  <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0 pb-2.5">
                  <h3 className="text-[17px] text-wa-primary truncate">{contact.name}</h3>
                  <p className="text-[13px] text-wa-secondary truncate">{contact.status}</p>
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* No results */}
        {searchTerm && filteredContacts.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 gap-3 text-wa-secondary">
            <Search className="w-12 h-12 opacity-20" />
            <p className="text-[14px]">No contacts found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewChatPanel;
