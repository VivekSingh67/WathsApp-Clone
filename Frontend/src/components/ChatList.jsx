import React from 'react';
import ChatItem from './ChatItem';

const ChatList = ({ chats, selectedChatId, onChatSelect }) => {
  return (
    <div className="overflow-y-auto h-[calc(100vh-120px)] bg-white scrollbar-thin">
      {chats.length > 0 ? (
        chats.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            active={selectedChatId === chat.id}
            onClick={() => onChatSelect(chat.id)}
          />
        ))
      ) : (
        <div className="flex flex-col items-center justify-center h-40 text-whatsapp-secondary p-4 text-center">
          <p className="text-sm italic">No chats found.</p>
        </div>
      )}
    </div>
  );
};

export default ChatList;
