import React from 'react';
import { CircleDashed, MessageSquarePlus, EllipsisVertical } from 'lucide-react';
import { currentUser } from '../data/dummyData';

const SidebarHeader = () => {
  return (
    <div className="flex items-center justify-between p-3 bg-whatsapp-panel sticky top-0 z-10 border-r border-whatsapp-border">
      <div className="w-10 h-10 rounded-full overflow-hidden cursor-pointer shadow-sm">
        <img src={currentUser.avatar} alt="Profile" className="w-full h-full object-cover" />
      </div>
      <div className="flex gap-4 text-whatsapp-secondary">
        <div className="p-2 rounded-full hover:bg-black/5 cursor-pointer transition-colors">
          <CircleDashed className="w-6 h-6" />
        </div>
        <div className="p-2 rounded-full hover:bg-black/5 cursor-pointer transition-colors">
          <MessageSquarePlus className="w-6 h-6" />
        </div>
        <div className="p-2 rounded-full hover:bg-black/5 cursor-pointer transition-colors">
          <EllipsisVertical className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default SidebarHeader;
