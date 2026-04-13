import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, MoreVertical, Trash2 } from 'lucide-react';

const StatusViewer = ({ status, onClose, onDelete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const totalMedia = status.media?.length || 0;

  const handleNext = useCallback(() => {
    if (currentIndex < totalMedia - 1) {
      setCurrentIndex(prev => prev + 1);
      setProgress(0);
    } else {
      onClose();
    }
  }, [currentIndex, totalMedia, onClose]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setProgress(0);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (progress >= 100) {
      handleNext();
    }
  }, [progress, handleNext]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => prev + 1);
    }, 50); // 5 seconds total (100 * 50ms)

    return () => clearInterval(timer);
  }, [currentIndex]);

  if (!status || !status.media || status.media.length === 0) return null;

  const currentMedia = status.media[currentIndex];

  return (
    <div className="fixed inset-0 bg-black z-[1000] flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
      {/* Top Controls Overlay */}
      <div className="absolute top-0 inset-x-0 z-[1010] p-4 flex flex-col gap-4">
        {/* Progress Bars */}
        <div className="flex gap-1.5 px-2">
          {status.media.map((_, idx) => (
            <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{ 
                  width: idx === currentIndex ? `${progress}%` : idx < currentIndex ? '100%' : '0%' 
                }}
              />
            </div>
          ))}
        </div>

        {/* User Info & Actions */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="p-1 hover:bg-white/10 rounded-full text-white transition-colors"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>
            <div className="flex items-center gap-3">
              <img 
                src={status.avatar} 
                alt={status.name} 
                className="w-10 h-10 rounded-full object-cover border border-white/20"
              />
              <div className="text-white">
                <h3 className="font-medium text-[15px] leading-tight">{status.name}</h3>
                <p className="text-[13px] text-white/70 leading-tight">{status.time}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {status.isMe && onDelete && (
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(currentMedia.id); }}
                className="p-2 hover:bg-white/10 rounded-full text-white transition-colors text-red-400 hover:text-red-500"
                title="Delete this status"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
            <button className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
              <MoreVertical className="w-6 h-6" />
            </button>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full text-white transition-colors ml-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative w-full max-w-[500px] h-full flex items-center justify-center">
        {/* Navigation Areas (Invisible but with visible icons on hover/mobile) */}
        <div 
          className="absolute left-0 top-0 bottom-0 w-1/4 z-[1005] cursor-pointer flex items-center justify-start pl-4 group/nav"
          onClick={handlePrev}
        >
          {currentIndex > 0 && (
            <div className="p-2 rounded-full bg-black/20 text-white/50 group-hover/nav:bg-black/40 group-hover/nav:text-white transition-all">
               <ChevronLeft size={32} />
            </div>
          )}
        </div>
        <div 
          className="absolute right-0 top-0 bottom-0 w-1/4 z-[1005] cursor-pointer flex items-center justify-end pr-4 group/nav"
          onClick={handleNext}
        >
          <div className="p-2 rounded-full bg-black/20 text-white/50 group-hover/nav:bg-black/40 group-hover/nav:text-white transition-all">
             <ChevronRight size={32} />
          </div>
        </div>

        {/* Media Container */}
        <div className={`w-full h-full flex items-center justify-center rounded-xl overflow-hidden shadow-2xl ${currentMedia.type === 'text' ? 'bg-[#558661]' : 'bg-[#111b21]'}`}>
          {currentMedia.type === 'text' ? (
             <h1 className="text-white text-3xl font-medium text-center p-8 break-words max-w-full">{currentMedia.url}</h1>
          ) : currentMedia.type === 'video' ? (
             <video 
               src={currentMedia.url} 
               autoPlay 
               controls={false}
               className="max-w-full max-h-full object-contain select-none"
             />
          ) : (
             <img 
               src={currentMedia.url} 
               alt="Status media" 
               className="max-w-full max-h-full object-contain select-none"
             />
          )}
        </div>
      </div>

      {/* Reply Section (Bottom) */}
      <div className="absolute bottom-0 inset-x-0 p-8 flex flex-col items-center gap-4 z-[1010]">
        <button className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition-all transform hover:-translate-y-1">
          <ChevronRight className="w-6 h-6 -rotate-90" />
          <span className="text-[14px] font-medium">REPLY</span>
        </button>
      </div>
    </div>
  );
};

export default StatusViewer;
