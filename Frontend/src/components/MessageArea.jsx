import React, { useEffect, useRef, useState } from 'react';
import MessageBubble from './MessageBubble';
import { useChat } from '../context/ChatContext';
import { Lock } from 'lucide-react';

const MessageArea = ({ messages, chatId }) => {
  const scrollRef = useRef(null);
  const { deleteMessage, showConfirm, chatSearchTerm } = useChat();

  const scrollToBottom = () => {
    if (scrollRef.current && !chatSearchTerm) {
        scrollRef.current.scrollTo({
            top: scrollRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, chatSearchTerm]);

  const handleEdit = (msg) => {
    // We'll use a global state for the message being edited
    // so ChatInput can pick it up
    window.dispatchEvent(new CustomEvent('edit-message', { detail: msg }));
  };

  const handleDelete = (msgId) => {
    showConfirm(
      "Delete message?",
      "Are you sure you want to delete this message?",
      () => deleteMessage(chatId, msgId)
    );
  };


  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto p-4 flex flex-col relative z-10 custom-scrollbar"
    >
      <div className="flex flex-col gap-1 w-full max-w-[900px] mx-auto min-h-full pb-12">
        {!chatSearchTerm && (
          <div className="mx-auto bg-white/90 text-wa-secondary text-[12px] px-3 py-1.5 rounded-lg shadow-sm my-4 text-center max-w-[80%] flex items-center gap-2 border border-wa-border">
              <Lock className="w-3 h-3 opacity-60" />
              <span>Messages are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.</span>
          </div>
        )}
        
        {messages.map((msg) => (
          <MessageBubble 
            key={msg.id} 
            message={msg} 
            isMe={msg.sender === 'me'} 
            onEdit={handleEdit}
            onDelete={handleDelete}
            chatId={chatId}
          />
        ))}

        {/* Dedicated spacer for bottom gap to ensure last message clears the input bar natively */}
        <div className="h-10 w-full shrink-0"></div>
      </div>
    </div>
  );
};

export default MessageArea;
