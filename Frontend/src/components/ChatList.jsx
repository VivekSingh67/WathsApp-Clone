import React from 'react';
import ChatItem from './ChatItem';

const ChatList = ({ chats, selectedChatId, onChatSelect }) => {
  return (
    <div className="flex-1 overflow-y-auto bg-white">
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
        <div className="flex flex-col items-center justify-center p-10 text-center">
          <p className="text-[14px] text-wa-secondary">No chats found.</p>
        </div>
      )}
    </div>
  );
};

export default ChatList;
