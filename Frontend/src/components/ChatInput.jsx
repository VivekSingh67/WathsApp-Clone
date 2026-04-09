import React, { useState, useEffect, useRef } from 'react';
import { Smile, Mic, Send, X, Plus, FileText, Camera, Image, User, BarChart2, Sticker } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import EmojiPicker from 'emoji-picker-react';

const attachmentOptions = [
  { id: 'document', label: 'Document', Icon: FileText, color: 'bg-[#7f66ff]' },
  { id: 'photos', label: 'Photos & videos', Icon: Image, color: 'bg-[#007bfc]' },
  { id: 'camera', label: 'Camera', Icon: Camera, color: 'bg-[#ff2e74]' },
  { id: 'contact', label: 'Contact', Icon: User, color: 'bg-[#06a3fe]' },
  { id: 'poll', label: 'Poll', Icon: BarChart2, color: 'bg-[#ffbc38]' },
  { id: 'sticker', label: 'New sticker', Icon: Sticker, color: 'bg-[#02a698]' },
];

const ChatInput = ({ chatId, onOpenPoll }) => {
  const [text, setText] = useState('');
  const [editingMessage, setEditingMessage] = useState(null);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const menuRef = useRef(null);
  const emojiRef = useRef(null);
  const photoInputRef = useRef(null);
  const docInputRef = useRef(null);
  
  const { sendMessage, editMessage, setIsTyping } = useChat();

  useEffect(() => {
    const handleEditEvent = (e) => {
      setEditingMessage(e.detail);
      setText(e.detail.text);
    };
    window.addEventListener('edit-message', handleEditEvent);
    
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowAttachmentMenu(false);
      }
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('edit-message', handleEditEvent);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSend = () => {
    if (!text.trim()) return;
    if (editingMessage) {
      editMessage(chatId, editingMessage.id, text);
      setEditingMessage(null);
    } else {
      sendMessage(chatId, text);
    }
    setText('');
    setIsTyping(false);
    setShowEmojiPicker(false);
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        sendMessage(chatId, file.name, type, reader.result);
      };
      reader.readAsDataURL(file);
    }
    setShowAttachmentMenu(false);
  };

  const handleChange = (e) => {
    setText(e.target.value);
    setIsTyping(e.target.value.length > 0);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
    if (e.key === 'Escape' && editingMessage) cancelEdit();
  };

  const cancelEdit = () => {
    setEditingMessage(null);
    setText('');
  };

  const handleAttachmentClick = (id) => {
    if (id === 'photos') photoInputRef.current.click();
    else if (id === 'document') docInputRef.current.click();
    else if (id === 'poll') onOpenPoll();
    setShowAttachmentMenu(false);
  };

  const onEmojiClick = (emojiObject) => {
    setText(prev => prev + emojiObject.emoji);
  };

  return (
    <div className="flex flex-col w-full shrink-0 relative z-50">
      {/* Hidden Inputs */}
      <input 
        type="file" 
        ref={photoInputRef} 
        className="hidden" 
        accept="image/*,video/*" 
        onChange={(e) => handleFileChange(e, 'image')}
      />
      <input 
        type="file" 
        ref={docInputRef} 
        className="hidden" 
        onChange={(e) => handleFileChange(e, 'document')}
      />

      {/* Emoji Picker Popup */}
      {showEmojiPicker && (
        <div ref={emojiRef} className="absolute bottom-[70px] left-4 z-[60] animate-in slide-in-from-bottom-4 duration-200">
           <EmojiPicker 
             onEmojiClick={onEmojiClick}
             autoFocusSearch={false}
             theme="light"
             searchDisabled={true}
             skinTonesDisabled={true}
             width={320}
             height={400}
           />
        </div>
      )}

      {/* Attachment Menu */}
      {showAttachmentMenu && (
        <div 
          ref={menuRef}
          className="absolute bottom-[70px] left-4 w-[200px] bg-white rounded-xl shadow-2xl py-2 animate-in slide-in-from-bottom-4 duration-200 z-[60]"
        >
          {attachmentOptions.map(({ id, label, Icon, color }) => (
            <button
              key={id}
              onClick={() => handleAttachmentClick(id)}
              className="w-full h-[52px] flex items-center gap-4 px-4 hover:bg-wa-hover transition-colors group"
            >
              <div className={`w-8 h-8 ${color} rounded-full flex items-center justify-center text-white`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[14px] text-wa-primary font-normal">{label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Edit Mode Banner */}
      {editingMessage && (
        <div className="bg-[#f0f2f5] px-5 py-2 flex items-center justify-between border-t border-wa-border">
          <div className="flex flex-col border-l-4 border-wa-green pl-3 overflow-hidden">
            <span className="text-[13px] text-wa-green font-medium">Edit message</span>
            <span className="text-[12px] text-wa-secondary truncate">{editingMessage.text}</span>
          </div>
          <button onClick={cancelEdit} className="p-1 hover:bg-wa-hover rounded-full">
            <X className="w-5 h-5 text-wa-secondary" />
          </button>
        </div>
      )}

      {/* Input Row */}
      <div className="px-3 py-2 bg-[#f0f2f5] flex items-center gap-2 min-h-[62px]">
        {/* + icon */}
        <div className="relative">
          <button 
            onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
            className={`p-2 hover:bg-wa-hover rounded-full transition-all text-wa-secondary ${showAttachmentMenu ? 'rotate-45 text-wa-green' : ''}`}
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        {/* Emoji icon */}
        <button 
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className={`p-2 hover:bg-wa-hover rounded-full transition-colors ${showEmojiPicker ? 'text-wa-green bg-wa-hover' : 'text-wa-secondary'}`}
        >
          <Smile className="w-6 h-6" />
        </button>

        {/* Text input */}
        <div className="flex-1 bg-white rounded-lg px-4 py-2 min-h-[42px] flex items-center shadow-sm">
          <input
            type="text"
            placeholder="Type a message"
            className="w-full bg-transparent border-none outline-none text-[15px] text-wa-primary placeholder:text-[#8696a0]"
            value={text}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>

        {/* Send or Mic */}
        {text.trim() ? (
          <button
            onClick={handleSend}
            className="p-2 bg-wa-green hover:bg-wa-green-hover rounded-full transition-colors text-white ml-1"
          >
            <Send className="w-5 h-5" />
          </button>
        ) : (
          <button className="p-2 hover:bg-wa-hover rounded-full transition-colors text-wa-secondary ml-1">
            <Mic className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ChatInput;
