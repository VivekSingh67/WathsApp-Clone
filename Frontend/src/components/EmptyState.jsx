import React from 'react';
import { Lock } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#f8f9fa] border-b-[6px] border-whatsapp-green/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{
          backgroundImage: `url('https://i.pinimg.com/originals/85/70/f6/8570f6339d318933fa58066668700200.jpg')`,
          backgroundSize: '400px'
      }}></div>
      <div className="max-w-md text-center p-8 z-10 transition-all duration-700 animate-in fade-in zoom-in slide-in-from-bottom-4">
        <div className="w-64 h-64 mx-auto mb-8 bg-gray-200 rounded-full flex items-center justify-center p-4 shadow-xl">
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/1200px-WhatsApp.svg.png" 
                alt="WhatsApp Web" 
                className="w-full h-full object-contain filter grayscale-[0.2]"
            />
        </div>
        <h1 className="text-[32px] text-whatsapp-primary font-light mb-4">WhatsApp Web</h1>
        <p className="text-whatsapp-secondary text-[14px] leading-relaxed mb-10">
          Send and receive messages without keeping your phone online.<br />
          Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
        </p>
        <div className="flex items-center justify-center gap-1.5 text-whatsapp-secondary text-[14px] mt-auto">
          <Lock className="w-3.5 h-3.5" />
          <span>End-to-end encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
