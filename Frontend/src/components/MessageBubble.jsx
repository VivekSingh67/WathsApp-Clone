import React, { useState, useRef, useEffect } from 'react';
import { Check, CheckCheck, Pencil, Trash2, ChevronDown, FileText, Download } from 'lucide-react';
import { useChat } from '../context/ChatContext';

const MessageBubble = ({ message, isMe, onEdit, onDelete, chatId }) => {
  const { chatSearchTerm, votePoll } = useChat();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    if (showMenu) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  const renderStatus = () => {
    if (message.status === 'sent') return <Check className="w-3.5 h-3.5 text-wa-secondary opacity-50" />;
    if (message.status === 'delivered') return <CheckCheck className="w-3.5 h-3.5 text-wa-secondary opacity-50" />;
    if (message.status === 'read') return <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />;
    return null;
  };

  const getHighlightedText = (text, highlight) => {
    if (!highlight || !highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === highlight.toLowerCase() 
            ? <mark key={i} className="bg-yellow-200 text-black rounded-sm px-0.5">{part}</mark> 
            : part
        )}
      </span>
    );
  };

  const renderMessageContent = () => {
    switch (message.type) {
      case 'image':
        return (
          <div className="flex flex-col gap-1 p-1">
            <div className={`overflow-hidden rounded-md ${message.text ? 'mb-1' : ''}`}>
               <img src={message.content} alt="Sent file" className="w-full max-h-[300px] object-cover hover:scale-[1.02] transition-transform cursor-pointer" />
            </div>
            {message.text && message.text !== '📷 Photo' && (
              <span className="text-wa-primary text-[14.2px] leading-relaxed break-words whitespace-pre-wrap px-1">
                {getHighlightedText(message.text, chatSearchTerm)}
              </span>
            )}
          </div>
        );
      case 'document':
        // Fake file size for demonstration based on name length
        const fakeSize = (message.text ? Math.abs(message.text.length * 15) + 100 : 250);
        const displayName = message.text || 'Document.pdf';
        
        return (
          <div className={`p-1 mb-1 min-w-[280px] max-w-[320px] rounded-lg ${isMe ? 'bg-[#d9fdd3]' : 'bg-white'}`}>
            <div className="flex items-start gap-4 p-3 bg-black/5 rounded-t-lg border-b border-black/5 hover:bg-black/10 transition-colors cursor-pointer group/doc">
              {/* PDF Icon container */}
              <div className="w-10 h-10 bg-[#e74c3c] rounded flex items-center justify-center shadow-sm shrink-0 mt-0.5">
                <span className="text-white font-bold text-[10px] uppercase">PDF</span>
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-[15px] font-normal text-wa-primary truncate leading-tight mt-0.5">{displayName}</span>
                <span className="text-[13px] text-wa-secondary uppercase mt-1 tracking-wide">PDF • {fakeSize} kB</span>
              </div>
            </div>
            {/* Open / Save As footer */}
            <div className="flex items-center justify-between px-6 py-2.5 bg-black/[0.02] rounded-b-lg">
               <button className="text-[#00a884] font-medium text-[14px] hover:underline active:opacity-70 transition-opacity">Open</button>
               <button className="text-[#00a884] font-medium text-[14px] hover:underline active:opacity-70 transition-opacity">Save as...</button>
            </div>
          </div>
        );
      case 'poll':
        const poll = message.content;
        const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes.length, 0);
        
        return (
          <div className="flex flex-col pt-1 pb-0 min-w-[280px] max-w-[320px]">
             {/* Poll Header */}
             <div className="flex flex-col px-2 mb-2">
               <h3 className="text-[15.5px] font-normal text-wa-primary leading-snug">{poll.question}</h3>
             </div>
             
             {/* Options */}
             <div className="flex flex-col px-1 pb-1">
                {poll.options.map((opt, idx) => {
                  const percentage = totalVotes > 0 ? (opt.votes.length / totalVotes) * 100 : 0;
                  const hasVoted = opt.votes.includes('me');
                  
                  return (
                    <div key={idx} className="flex flex-col mt-0.5">
                        <button 
                          onClick={() => votePoll(chatId, message.id, idx)}
                          className="flex items-center gap-3 w-full text-left px-2 py-2 hover:bg-black/5 transition-colors relative group/poll rounded-md"
                        >
                           {/* Tick Circle */}
                           <div className={`w-[18px] h-[18px] rounded-full border-[1.5px] transition-colors shrink-0 flex items-center justify-center ${
                             hasVoted ? 'border-[#00a884] bg-[#00a884]' : 'border-wa-secondary opacity-60 group-hover/poll:border-[#00a884]'
                           }`}>
                              {hasVoted && (
                                <svg viewBox="0 0 24 24" width="10" height="10" fill="white">
                                   <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path>
                                </svg>
                              )}
                           </div>
                           
                           {/* Text & Progress Container */}
                           <div className="flex flex-col flex-1 relative min-w-0">
                               <div className="flex items-center justify-between z-10 relative">
                                   <span className="text-[14.5px] text-wa-primary font-normal truncate pr-2">{opt.text}</span>
                                   {opt.votes.length > 0 && (
                                     <span className="text-[13px] text-wa-secondary">{opt.votes.length}</span>
                                   )}
                               </div>
                               {/* Progress Bar (Inline under text) */}
                               <div className="w-full h-[3px] rounded-full bg-wa-secondary/20 mt-1 relative overflow-hidden">
                                   <div 
                                      className="absolute inset-y-0 left-0 bg-[#00a884] transition-all duration-300"
                                      style={{ width: `${percentage}%` }}
                                   ></div>
                               </div>
                           </div>
                        </button>
                    </div>
                  )
                })}
             </div>
             
             {/* View votes Footer */}
             <div className="flex justify-center border-t border-black/5 mt-1 pt-2.5 pb-1">
                <button className="text-[#00a884] text-[13.5px] font-medium hover:underline transition-all">View votes</button>
             </div>
          </div>
        );
      default:
        return (
          <span className="text-wa-primary text-[14.2px] leading-relaxed break-words whitespace-pre-wrap px-1">
             {getHighlightedText(message.text, chatSearchTerm)}
          </span>
        );
    }
  };

  return (
    <div className={`flex w-full mb-[4.5px] group ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`relative px-1.5 py-1.5 rounded-lg max-w-[85%] sm:max-w-[75%] shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] transition-all ${
          isMe ? 'bg-wa-outgoing rounded-tr-none' : 'bg-wa-incoming rounded-tl-none'
        }`}
      >
        {/* Dropdown Chevron */}
        <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 hover:bg-black/5 rounded-full text-wa-secondary transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {showMenu && (
            <div 
              ref={menuRef}
              className="absolute top-8 right-0 min-w-[140px] bg-white shadow-xl rounded-lg py-1 z-[100] animate-in fade-in zoom-in-95 duration-100"
            >
              {isMe && message.type === 'text' && (
                <button 
                  onClick={() => { onEdit(message); setShowMenu(false); }}
                  className="w-full text-left px-4 py-2 hover:bg-wa-hover text-[14px] text-wa-primary flex items-center gap-3"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
              )}
              <button 
                onClick={() => { onDelete(message.id); setShowMenu(false); }}
                className="w-full text-left px-4 py-2 hover:bg-wa-hover text-[14px] text-red-500 flex items-center gap-3"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Bubble Tail */}
        {isMe ? (
          <div className="absolute top-0 -right-2 w-2 h-3 overflow-hidden pointer-events-none">
             <div className="w-4 h-4 bg-wa-outgoing rotate-45 -translate-x-3 -translate-y-2"></div>
          </div>
        ) : (
          <div className="absolute top-0 -left-2 w-2 h-3 overflow-hidden pointer-events-none">
             <div className="w-4 h-4 bg-wa-incoming rotate-45 translate-x-1 -translate-y-2"></div>
          </div>
        )}

        <div className="flex flex-col min-w-[80px] relative">
          {renderMessageContent()}
          <div className="flex items-center gap-1 self-end mt-1 px-1">
            {message.edited && (
              <span className="text-[11px] text-wa-secondary lowercase opacity-60 mr-1 italic">edited</span>
            )}
            <span className="text-[11px] text-wa-secondary opacity-80 uppercase leading-none text-right">
              {message.time}
            </span>
            {isMe && renderStatus()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
