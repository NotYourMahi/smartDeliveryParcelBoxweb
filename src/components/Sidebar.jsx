import {
  CpuIcon,
  DashboardIcon,
  HistoryIcon,
  InfoIcon,
  KeyIcon,
  PackageIcon,
  SettingsIcon,
  CloseIcon,
} from './Icons';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
  { id: 'otp', label: 'OTP Management', icon: KeyIcon },
  { id: 'history', label: 'Delivery History', icon: HistoryIcon },
  { id: 'device', label: 'Device Status', icon: CpuIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
  { id: 'about', label: 'About', icon: InfoIcon },
];

export default function Sidebar({ activePage, onSelectPage, isOpen, onClose }) {
  const handleSelect = (pageId) => {
    onSelectPage(pageId);
    onClose();
  };

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`} aria-label="Main Navigation">
        <div className="sidebar-brand">
          <div className="sidebar-brand-left">
            <div className="sidebar-logo">
              <PackageIcon />
            </div>
            <div className="sidebar-brand-text">
              <span className="sidebar-title">Smart Parcel Box</span>
              <span className="sidebar-subtitle">ECE Smart Locker</span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Menu</span>
          <ul className="sidebar-list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`sidebar-link ${isActive ? 'sidebar-link--active' : ''}`}
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="sidebar-link-icon" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-device-card">
            <div className="sidebar-device-top">
              <span className="sidebar-device-id">Unit #SPB-ECE-01</span>
              <span className="status-badge status-badge--danger">
                <span className="status-dot" />
                Offline
              </span>
            </div>
            <p className="sidebar-device-note">
              Demo UI mode. ESP32 &amp; Firebase sync pending.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
