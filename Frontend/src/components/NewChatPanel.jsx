import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Search, X, Grid3X3 } from 'lucide-react';
import axios from 'axios';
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
];

const NewChatPanel = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const { createOrFetchChat, user } = useChat();

  const fetchContacts = async (query = '') => {
    try {
      setLoading(true);
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get(`/api/users?search=${query}`, config);
      setSearchResult(data);
    } catch (error) {
      console.log('Failed to Load the Contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchContacts();
    } else {
      setSearchTerm('');
      setSearchResult([]);
    }
  }, [isOpen]);

  const handleSearch = (query) => {
    setSearchTerm(query);
    fetchContacts(query);
  };

  const handleSelectContact = async (contactUser) => {
    await createOrFetchChat(contactUser._id);
    setSearchTerm('');
    setSearchResult([]);
    onClose();
  };

  const handleClose = () => {
    setSearchTerm('');
    setSearchResult([]);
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
      </div>

      {/* Search Bar */}
      <div className="px-4 pb-3 shrink-0">
        <div className="flex items-center gap-2 border border-wa-border focus-within:border-wa-green rounded-full px-3 py-1.5 bg-white transition-colors">
          <Search className="w-4 h-4 text-wa-secondary shrink-0" />
          <input
            type="text"
            placeholder="Search name or email"
            className="flex-1 bg-transparent border-none outline-none text-[14px] text-wa-primary placeholder:text-wa-secondary"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            autoFocus={isOpen}
          />
          {searchTerm && (
            <button onClick={() => handleSearch('')}>
              <X className="w-4 h-4 text-wa-secondary hover:text-wa-primary transition-colors" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {!searchTerm && (
          <div className="mb-2">
            {quickOptions.map((opt) => (
              <div
                key={opt.id}
                className="flex items-center gap-4 px-4 py-3 hover:bg-wa-hover cursor-pointer transition-colors"
                onClick={() => alert('Group Creation Logic to be implemented')}
              >
                <div className={`w-12 h-12 rounded-full ${opt.bgColor} flex items-center justify-center shrink-0 shadow-sm`}>
                  {opt.icon}
                </div>
                <span className="text-[17px] text-wa-primary">{opt.label}</span>
              </div>
            ))}
          </div>
        )}

        {loading ? (
             <div className="flex items-center justify-center p-4">
                 <span className="text-wa-secondary">Searching...</span>
             </div>
        ) : (
             searchResult?.map((contact) => (
              <div
                key={contact._id}
                onClick={() => handleSelectContact(contact)}
                className="flex items-center gap-4 px-4 py-2.5 hover:bg-wa-hover cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-gray-200">
                  <img 
                    src={contact.pic === 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg' || !contact.pic ? `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&background=00a884&color=fff` : contact.pic} 
                    alt={contact.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1 min-w-0 pb-2.5 border-b border-wa-border/50">
                  <h3 className="text-[17px] text-wa-primary truncate">{contact.name}</h3>
                  <p className="text-[13px] text-wa-secondary truncate">{contact.email}</p>
                </div>
              </div>
            ))
        )}

        {/* No results */}
        {searchTerm && !loading && searchResult.length === 0 && (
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
