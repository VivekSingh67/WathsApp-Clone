import React, { useEffect, useRef } from 'react';
import { Users, Star, Archive, Settings, LogOut } from 'lucide-react';

const menuOptions = [
  { id: 'group', label: 'New group', Icon: Users },
  { id: 'starred', label: 'Starred messages', Icon: Star },
  { id: 'archived', label: 'Archived', Icon: Archive },
  { id: 'settings', label: 'Settings', Icon: Settings },
  { id: 'logout', label: 'Log out', Icon: LogOut },
];

const MoreMenu = ({ isOpen, onClose }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="absolute top-[42px] right-0 w-[190px] bg-white shadow-lg rounded-lg py-1 z-[200] origin-top-right"
      style={{ animation: 'menuFadeIn 0.15s ease-out' }}
    >
      {menuOptions.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => { console.log(id); onClose(); }}
          className="w-full text-left px-5 py-2 hover:bg-wa-hover text-[14.5px] text-wa-primary transition-colors"
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default MoreMenu;
