import React from 'react';
import { useChat } from '../context/useChat';
/**
 * WhatsApp Web sidebar — all icons use hard-coded stroke colors,
 * no currentColor, no Tailwind, pure inline styles only.
 */

const ICON_COLOR_DEFAULT = '#54656f';
const ICON_COLOR_ACTIVE  = '#111b21';

const mkIcon = (paths) => ({ active = false }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke={active ? ICON_COLOR_ACTIVE : ICON_COLOR_DEFAULT}
    strokeWidth={active ? 2.2 : 1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'block', flexShrink: 0 }}
  >
    {paths}
  </svg>
);

const ChatSvg = ({ active }) => mkIcon(
  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
)({ active });

const PhoneSvg = ({ active }) => mkIcon(
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 15 19.79 19.79 0 0 1 1.93 6.33 2 2 0 0 1 3.91 4l3-.06a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 11.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
)({ active });

const StatusSvg = ({ active }) => mkIcon(
  <circle cx="12" cy="12" r="10" strokeDasharray="4 2" />
)({ active });

const CommunitySvg = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke={active ? ICON_COLOR_ACTIVE : ICON_COLOR_DEFAULT}
    strokeWidth={active ? 2.2 : 1.8}
    strokeLinecap="round" strokeLinejoin="round"
    style={{ display: 'block', flexShrink: 0 }}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const UpdateSvg = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke={active ? ICON_COLOR_ACTIVE : ICON_COLOR_DEFAULT}
    strokeWidth={active ? 2.2 : 1.8}
    strokeLinecap="round" strokeLinejoin="round"
    style={{ display: 'block', flexShrink: 0 }}>
    <polyline points="8 17 12 21 16 17" />
    <line x1="12" y1="12" x2="12" y2="21" />
    <path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29" />
  </svg>
);

const ChannelSvg = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke={active ? ICON_COLOR_ACTIVE : ICON_COLOR_DEFAULT}
    strokeWidth={active ? 2.2 : 1.8}
    strokeLinecap="round" strokeLinejoin="round"
    style={{ display: 'block', flexShrink: 0 }}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const MetaSvg = () => (
  <svg width="22" height="22" viewBox="0 0 48 48" fill="none"
    style={{ display: 'block', flexShrink: 0 }}>
    <circle cx="24" cy="24" r="20" stroke="#0866ff" strokeWidth="3.5" strokeDasharray="7 2.5" />
    <circle cx="24" cy="24" r="9"  fill="#0866ff" opacity="0.25" />
  </svg>
);

/* ─── Nav Button ─────────────────────────────── */
const NavBtn = ({ id, Svg, label, badge, dot, active, onClick }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <button
      onClick={() => onClick(id)}
      title={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        padding: '10px 0',
        borderRadius: '12px',
        border: 'none',
        cursor: 'pointer',
        background: active ? '#e9edef' : hovered ? '#f5f6f6' : 'transparent',
        transition: 'background 0.15s',
        outline: 'none',
      }}
    >
      <Svg active={active} />

      {/* Number badge */}
      {badge != null && (
        <span style={{
          position: 'absolute', top: 3, right: 3,
          background: '#f03e3e', color: '#fff',
          fontSize: 10, fontWeight: 700,
          minWidth: 16, height: 16, padding: '0 3px',
          borderRadius: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          lineHeight: 1, pointerEvents: 'none',
        }}>
          {badge}
        </span>
      )}

      {/* Dot badge */}
      {dot && !badge && (
        <span style={{
          position: 'absolute', top: 5, right: 5,
          width: 9, height: 9, borderRadius: '50%',
          border: '2px solid #fff',
          background: dot === 'green' ? '#25d366' : dot === 'blue' ? '#0866ff' : '#f03e3e',
          pointerEvents: 'none',
        }} />
      )}
    </button>
  );
};

/* ─── SideNav ─────────────────────────────────── */
const SideNav = ({ activeTab, onTabChange }) => {
  const { user, setUser, allChats, callHistory } = useChat();

  const unreadMessagesCount = allChats?.reduce((acc, chat) => acc + (chat.unreadCount || 0), 0) || null;
  const missedCallsCount = callHistory?.filter(call => call.incoming && call.missed).length || null;

  const topTabs = [
    { id: 'chats',       Svg: ChatSvg,      label: 'Chats',       badge: unreadMessagesCount,    dot: null    },
    { id: 'calls',       Svg: PhoneSvg,     label: 'Calls',       badge: missedCallsCount,       dot: null    },
    { id: 'status',      Svg: StatusSvg,    label: 'Status',      badge: null, dot: 'green' },
    { id: 'communities', Svg: CommunitySvg, label: 'Communities', badge: null, dot: null    },
  ];

  const bottomTabs = [
    { id: 'updates',  Svg: UpdateSvg,  label: 'Updates',  badge: null,    dot: null   },
    { id: 'channels', Svg: ChannelSvg, label: 'Channels', badge: null, dot: null   },
    { id: 'meta',     Svg: MetaSvg,    label: 'Meta AI',  badge: null, dot: null   },
  ];

  const handleLogout = () => {
    localStorage.removeItem('wa_user');
    setUser(null);
  };

  return (
    <div style={{
      width: 62, minWidth: 62,
      height: '100%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'stretch',
      background: '#ffffff',
      borderRight: '1px solid #e9edef',
      padding: '8px 0',
      justifyContent: 'space-between',
      flexShrink: 0,
      zIndex: 10,
      boxSizing: 'border-box',
    }}>
      {/* Top */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 6px' }}>
        {topTabs.map(tab => (
          <NavBtn key={tab.id} {...tab} active={activeTab === tab.id} onClick={onTabChange} />
        ))}
      </div>

      {/* Bottom + Profile */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '0 6px' }}>
        {bottomTabs.map(tab => (
          <NavBtn key={tab.id} {...tab} active={activeTab === tab.id} onClick={onTabChange} />
        ))}

        {/* Profile picture (with Logout) */}
        <div 
          onClick={handleLogout}
          title="Logout"
          style={{ marginTop: 10, marginBottom: 4, display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            overflow: 'hidden', cursor: 'pointer',
            flexShrink: 0,
            border: '2px solid transparent',
            transition: 'border-color 0.2s hover:border-red-500',
            backgroundColor: '#e0e0e0'
          }}>
            <img
              src={user && user.pic && user.pic !== 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg' ? user.pic : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=00a884&color=fff&size=72`}
              alt="Profile"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideNav;
