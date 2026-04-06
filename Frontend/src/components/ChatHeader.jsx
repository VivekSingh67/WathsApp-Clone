import React from 'react';
import { Search, EllipsisVertical, Video, Phone } from 'lucide-react';

const ChatHeader = ({ chat }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-whatsapp-panel border-l border-whatsapp-border sticky top-0 z-10 h-[64px] shadow-sm">
      <div className="flex items-center gap-3 cursor-pointer">
        <div className="w-10 h-10 rounded-full overflow-hidden shadow-md">
          <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="font-semibold text-whatsapp-primary leading-tight text-[16px]">{chat.name}</h2>
          <span className="text-[12.5px] text-whatsapp-secondary">
            {chat.online ? <span className="text-whatsapp-green font-medium">Online</span> : 'Last seen today at 10:00 AM'}
          </span>
        </div>
      </div>
      <div className="flex gap-1 text-whatsapp-secondary">
        <div className="p-2.5 rounded-full hover:bg-black/5 cursor-pointer transition-colors">
            <Video className="w-5 h-5" />
        </div>
        <div className="p-2.5 rounded-full hover:bg-black/5 cursor-pointer transition-colors mr-2">
            <Phone className="w-5 h-5" />
        </div>
        <div className="p-2.5 rounded-full hover:bg-black/5 cursor-pointer transition-colors border-l border-whatsapp-border/50 pl-4">
            <Search className="w-5 h-5" />
        </div>
        <div className="p-2.5 rounded-full hover:bg-black/5 cursor-pointer transition-colors">
            <EllipsisVertical className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
