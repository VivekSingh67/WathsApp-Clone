import React from 'react';
import { Lock, Laptop } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-wa-panel relative overflow-hidden px-4">
      <div className="max-w-[560px] text-center flex flex-col items-center">
        <div className="mb-8 relative">
           <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center p-8">
              <Laptop className="w-48 h-48 text-wa-secondary/20" strokeWidth={1} />
           </div>
        </div>
        
        <h1 className="text-[32px] text-wa-primary font-light mb-4">Download WhatsApp for Windows</h1>
        <p className="text-wa-secondary text-[14px] leading-relaxed mb-8 max-w-[460px]">
          Make calls, share your screen and get a faster experience when you download the Windows app.
        </p>
        
        <button className="bg-wa-green hover:bg-wa-green-hover text-white px-6 py-2 rounded-full font-medium transition-colors mb-20">
          Get from Microsoft Store
        </button>
        
        <div className="flex items-center justify-center gap-1.5 text-wa-secondary text-[14px] opacity-70">
          <Lock className="w-3.5 h-3.5" />
          <span>Your personal messages are end-to-end encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
