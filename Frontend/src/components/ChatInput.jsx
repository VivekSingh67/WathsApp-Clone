import React, { useState } from 'react';
import { Smile, Plus, Mic, Send } from 'lucide-react';

const ChatInput = ({ onSendMessage }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSendMessage(text);
      setText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="p-2.5 bg-whatsapp-panel flex items-center gap-4 border-l border-whatsapp-border sticky bottom-0 z-10 w-full shadow-[0_-2px_4px_rgba(0,0,0,0.02)]">
      <div className="flex gap-4 text-whatsapp-secondary pl-2">
        <div className="p-1 px-1.5 rounded-full hover:bg-black/5 cursor-pointer transition-colors active:bg-black/10">
            <Smile className="w-6 h-6" />
        </div>
        <div className="p-1 px-1.5 rounded-full hover:bg-black/5 cursor-pointer transition-colors active:bg-black/10">
            <Plus className="w-6 h-6 rotate-45" />
        </div>
      </div>
      <div className="flex-1 bg-white px-4 py-2 rounded-lg shadow-[0_1px_1px_rgba(0,0,0,0.05)] border border-transparent focus-within:border-whatsapp-green/20 transition-colors">
        <input
          type="text"
          placeholder="Type a message"
          className="bg-transparent border-none outline-none text-sm w-full font-light text-whatsapp-primary"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
        />
      </div>
      <div className="text-whatsapp-secondary flex items-center justify-center min-w-[50px]">
        {text.trim() ? (
          <div 
            className="p-2 bg-whatsapp-green text-white rounded-full cursor-pointer hover:bg-whatsapp-light transition-all shadow-md active:scale-95"
            onClick={handleSend}
          >
            <Send className="w-5 h-5 translate-x-[1px]" />
          </div>
        ) : (
          <div className="p-2 rounded-full hover:bg-black/5 cursor-pointer transition-colors active:bg-black/10">
            <Mic className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInput;
