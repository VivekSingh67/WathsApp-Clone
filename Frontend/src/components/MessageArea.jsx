import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

const MessageArea = ({ messages }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto p-4 bg-[#efeae2] scrollbar-thin flex flex-col relative"
    >
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
            backgroundImage: `url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')`,
            backgroundRepeat: 'repeat',
        }}
      />
      <div className="flex flex-col gap-1 z-10">
        <div className="mx-auto bg-[#d9f1ff]/80 text-whatsapp-primary text-[12.5px] px-3 py-1.5 rounded-lg shadow-sm mb-6 text-center max-w-[90%] flex items-center gap-2 border border-blue-100 z-20 backdrop-blur-sm">
            <span className="opacity-80">🔒 Messages are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.</span>
        </div>
        
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isMe={msg.sender === 'me'} />
        ))}
      </div>
    </div>
  );
};

export default MessageArea;
