import React, { useState } from 'react';
import { X, Plus, Trash2, GripVertical } from 'lucide-react';

const PollModal = ({ isOpen, onClose, onSend }) => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [allowMultiple, setAllowMultiple] = useState(true);

  if (!isOpen) return null;

  const handleAddOption = () => {
    if (options.length < 12) {
      setOptions([...options, '']);
    }
  };

  const handleRemoveOption = (index) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSend = () => {
    const validOptions = options.filter(opt => opt.trim() !== '');
    if (question.trim() && validOptions.length >= 2) {
      onSend({
        question: question.trim(),
        options: validOptions.map(opt => ({ text: opt, votes: [] })),
        allowMultiple
      });
      setQuestion('');
      setOptions(['', '']);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-[500px] h-full max-h-[600px] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center px-4 py-3 bg-[#00a884] text-white shrink-0">
          <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
          <h2 className="ml-4 text-[19px] font-medium">Create poll</h2>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* Question */}
          <div className="space-y-2">
            <label className="text-[14px] font-medium text-wa-secondary uppercase tracking-wide">Question</label>
            <input
              type="text"
              placeholder="Ask a question"
              className="w-full text-[16px] py-1 border-b-2 border-wa-border focus:border-wa-green outline-none transition-colors"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              autoFocus
            />
          </div>

          {/* Options */}
          <div className="space-y-4">
            <label className="text-[14px] font-medium text-wa-secondary uppercase tracking-wide">Options</label>
            <div className="space-y-3">
              {options.map((opt, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  <GripVertical className="w-5 h-5 text-wa-secondary opacity-30 group-hover:opacity-100 transition-opacity cursor-grab" />
                  <input
                    type="text"
                    placeholder="Add"
                    className="flex-1 text-[16px] py-1 border-b border-wa-border focus:border-wa-green outline-none transition-colors"
                    value={opt}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                  />
                  {options.length > 2 && (
                    <button 
                      onClick={() => handleRemoveOption(index)}
                      className="p-1 hover:bg-wa-hover rounded-full text-wa-secondary"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              
              {options.length < 12 && (
                <button 
                  onClick={handleAddOption}
                  className="flex items-center gap-3 text-wa-green hover:opacity-80 transition-opacity py-2 font-medium"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add option</span>
                </button>
              )}
            </div>
          </div>

          {/* Settings */}
          <div className="pt-4 border-t border-wa-border">
            <div className="flex items-center justify-between">
              <span className="text-wa-primary font-medium">Allow multiple answers</span>
              <button 
                onClick={() => setAllowMultiple(!allowMultiple)}
                className={`w-12 h-6 rounded-full relative transition-colors ${allowMultiple ? 'bg-wa-green' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${allowMultiple ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f0f2f5] flex justify-end">
          <button 
            onClick={handleSend}
            disabled={!question.trim() || options.filter(o => o.trim()).length < 2}
            className="w-12 h-12 bg-wa-green rounded-full flex items-center justify-center text-white shadow-lg shadow-wa-green/20 hover:bg-[#008f72] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PollModal;
