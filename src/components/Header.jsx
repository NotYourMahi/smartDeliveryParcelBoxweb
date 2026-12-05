import { useState, useRef, useEffect } from 'react';
import { BellIcon, MenuIcon } from './Icons';
import './Header.css';

export default function Header({
  ownerName,
  notifications,
  onMarkAllRead,
  onToggleSidebar,
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const popoverRef = useRef(null);

  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = ownerName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'SP';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </button>

        <div className="topbar-heading-group">
          <div className="topbar-title-row">
            <h1 className="topbar-project-name">Smart Parcel Box</h1>
            <span className="topbar-badge">ECE Project</span>
          </div>
          <p className="topbar-welcome">
            Welcome back, {ownerName}. Manage delivery access and box status from one place.
          </p>
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-notif-wrapper" ref={popoverRef}>
          <button
            type="button"
            className="topbar-icon-btn"
            onClick={() => setShowNotifications((prev) => !prev)}
            aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
            aria-expanded={showNotifications}
          >
            <BellIcon />
            {unreadCount > 0 && <span className="topbar-notif-dot" aria-hidden="true" />}
          </button>

          {showNotifications && (
            <div className="notif-dropdown" role="dialog" aria-label="Notifications">
              <div className="notif-dropdown-header">
                <span className="notif-dropdown-title">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="notif-mark-btn"
                    onClick={onMarkAllRead}
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <ul className="notif-list">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={`notif-item ${item.unread ? 'notif-item--unread' : ''}`}
                  >
                    <div className="notif-item-top">
                      <span className="notif-item-title">{item.title}</span>
                      <span className="notif-item-time">{item.time}</span>
                    </div>
                    <p className="notif-item-desc">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="topbar-profile">
          <div className="topbar-avatar" aria-hidden="true">
            {initials}
          </div>
          <div className="topbar-profile-info">
            <span className="topbar-profile-name">{ownerName}</span>
            <span className="topbar-profile-role">Box Owner</span>
          </div>
        </div>
      </div>
    </header>
  );
}
