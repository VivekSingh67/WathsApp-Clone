import React from 'react';

const ChatItem = ({ chat, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center px-3 py-3 gap-3 cursor-pointer hover:bg-whatsapp-panel transition-all duration-200 border-b border-whatsapp-border ${
        active ? 'bg-whatsapp-panel' : 'bg-white'
      }`}
    >
      <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 relative shadow-sm">
        <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
        {chat.online && (
          <div className="absolute bottom-1 right-1 w-3 h-3 bg-whatsapp-green border-2 border-white rounded-full"></div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-0.5">
          <h3 className="font-medium text-whatsapp-primary truncate text-[16px]">{chat.name}</h3>
          <span className={`text-[12px] whitespace-nowrap ${chat.unreadCount > 0 ? 'text-whatsapp-green font-semibold' : 'text-whatsapp-secondary'}`}>
            {chat.time}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-[14px] text-whatsapp-secondary truncate max-w-[200px]">{chat.lastMessage}</p>
          {chat.unreadCount > 0 && (
            <span className="bg-whatsapp-green text-white text-[12px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center shadow-sm">
              {chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatItem;
