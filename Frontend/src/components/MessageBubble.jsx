import React from 'react';
import { CheckCheck } from 'lucide-react';

const MessageBubble = ({ message, isMe }) => {
  return (
    <div className={`flex w-full mb-1.5 ${isMe ? 'justify-end animate-in fade-in slide-in-from-right-2' : 'justify-start animate-in fade-in slide-in-from-left-2'}`}>
      <div
        className={`relative px-3 py-1.5 rounded-lg max-w-[65%] shadow-sm text-[14.2px] group ${
          isMe ? 'bg-[#dcf8c6] rounded-tr-none' : 'bg-white rounded-tl-none'
        }`}
      >
        {!isMe && (
            <div className="absolute top-0 left-[-8px] w-0 h-0 border-t-[8px] border-t-white border-l-[8px] border-l-transparent"></div>
        )}
        {isMe && (
            <div className="absolute top-0 right-[-8px] w-0 h-0 border-t-[8px] border-t-[#dcf8c6] border-r-[8px] border-r-transparent"></div>
        )}
        <div className="pr-12 text-whatsapp-primary whitespace-pre-wrap">{message.text}</div>
        <div className="absolute right-1.5 bottom-1 flex items-center gap-1 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] text-whatsapp-secondary opacity-70 uppercase tracking-tighter">{message.time}</span>
          {isMe && <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
