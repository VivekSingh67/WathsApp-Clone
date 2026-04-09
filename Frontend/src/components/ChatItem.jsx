import React from 'react';
import { CheckCheck, Check } from 'lucide-react';

const ChatItem = ({ chat, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-0 cursor-pointer transition-colors duration-100 h-[72px] ${
        active ? 'bg-[#ebebeb]' : 'hover:bg-[#f5f6f6]'
      }`}
    >
      {/* Avatar — no border separator below it */}
      <div className="pl-3 pr-3 shrink-0">
        <div className="w-[49px] h-[49px] rounded-full overflow-hidden">
          <img
            src={chat.avatar}
            alt={chat.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Text Content — border-b only here */}
      <div className="flex-1 min-w-0 h-full flex flex-col justify-center pr-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[17px] text-[#111b21] font-normal truncate leading-tight pr-2">
            {chat.name}
          </h3>
          <span
            className={`text-[12px] whitespace-nowrap shrink-0 ${
              chat.unreadCount > 0 ? 'text-[#00a884] font-medium' : 'text-[#667781]'
            }`}
          >
            {chat.time}
          </span>
        </div>

        <div className="flex justify-between items-center mt-0.5">
          <div className="flex items-center gap-1 min-w-0 flex-1">
            {/* Status ticks for sent messages */}
            {chat.lastSentByMe && (
              <span className="shrink-0 text-[#53bdeb]">
                <CheckCheck className="w-4 h-4 inline" />
              </span>
            )}
            <p className="text-[13px] text-[#667781] truncate leading-tight">
              {chat.lastMessage}
            </p>
          </div>

          {/* Unread badge */}
          {chat.unreadCount > 0 && (
            <span className="ml-2 bg-[#00a884] text-white text-[12px] font-semibold h-5 min-w-[20px] px-1.5 rounded-full flex items-center justify-center shrink-0 leading-none">
              {chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatItem;
