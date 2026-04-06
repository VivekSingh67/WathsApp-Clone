import React from 'react';
import { Search, Filter } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  return (
    <div className="p-2 bg-white flex items-center gap-2 border-b border-whatsapp-border sticky top-[64px] z-10">
      <div className="flex-1 bg-whatsapp-panel flex items-center px-3 py-1.5 rounded-lg gap-3">
        <Search className="w-4 h-4 text-whatsapp-secondary" />
        <input
          type="text"
          placeholder="Search or start new chat"
          className="bg-transparent border-none outline-none text-sm w-full"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <Filter className="w-5 h-5 text-whatsapp-secondary cursor-pointer" />
    </div>
  );
};

export default SearchBar;
