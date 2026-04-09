import React from 'react';

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-[400px] p-6 animate-in zoom-in-95 duration-200"
        style={{ animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)' }}
      >
        <h2 className="text-[19px] font-medium text-wa-primary mb-3">
          {title}
        </h2>
        <p className="text-wa-secondary text-[14.5px] leading-relaxed mb-8">
          {message}
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-6 py-2 rounded-full border border-wa-border text-wa-green font-medium text-[14px] hover:bg-wa-hover transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm?.();
              onCancel();
            }}
            className="px-6 py-2 rounded-full bg-wa-green text-white font-medium text-[14px] hover:bg-wa-green-hover shadow-sm transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
