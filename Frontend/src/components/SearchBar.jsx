import React from 'react';
import { Search, ListFilter } from 'lucide-react';

const SearchBar = ({ onSearch, value }) => {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-white">
      <div className="flex-1 flex items-center bg-wa-search-bg rounded-lg px-3 py-1.5 relative group">
        <Search className="w-4 h-4 text-wa-secondary mr-6 group-focus-within:text-wa-green transition-colors" />
        <input
          type="text"
          placeholder="Search"
          className="w-full bg-transparent border-none outline-none text-[15px] text-wa-primary placeholder:text-wa-secondary"
          value={value}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <button className="p-1 hover:bg-wa-hover rounded-full text-wa-secondary">
         <ListFilter className="w-5 h-5" />
      </button>
    </div>
  );
};

export default SearchBar;
