import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './pages/DashboardView';
import OtpManagementView from './pages/OtpManagementView';
import DeliveryHistoryView from './pages/DeliveryHistoryView';
import DeviceStatusView from './pages/DeviceStatusView';
import SettingsView from './pages/SettingsView';
import AboutView from './pages/AboutView';
import {
  INITIAL_OTP_VALIDITY_SECONDS,
  NOTIFICATIONS,
  PLACEHOLDER_OTPS,
} from './data/sampleData';
import './App.css';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [ownerName, setOwnerName] = useState('Aarav Sharma');
  const [otpIndex, setOtpIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_OTP_VALIDITY_SECONDS);
  const [otpHelperMessage, setOtpHelperMessage] = useState('');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const currentOtp = PLACEHOLDER_OTPS[otpIndex];

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleRegenerateOtp = () => {
    setOtpIndex((prev) => (prev + 1) % PLACEHOLDER_OTPS.length);
    setSecondsLeft(INITIAL_OTP_VALIDITY_SECONDS);
    setOtpHelperMessage(
      'Demo OTP switched to next placeholder code and timer reset to 05:00.'
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const renderPage = () => {
    switch (activePage) {
      case 'otp':
        return (
          <OtpManagementView
            otp={currentOtp}
            secondsLeft={secondsLeft}
            onRegenerateOtp={handleRegenerateOtp}
            otpHelperMessage={otpHelperMessage}
          />
        );
      case 'history':
        return <DeliveryHistoryView />;
      case 'device':
        return <DeviceStatusView />;
      case 'settings':
        return (
          <SettingsView
            ownerName={ownerName}
            onUpdateOwnerName={setOwnerName}
          />
        );
      case 'about':
        return <AboutView />;
      case 'dashboard':
      default:
        return (
          <DashboardView
            otp={currentOtp}
            secondsLeft={secondsLeft}
            onRegenerateOtp={handleRegenerateOtp}
            otpHelperMessage={otpHelperMessage}
            onNavigate={setActivePage}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="app-main">
        <Header
          ownerName={ownerName}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onToggleSidebar={() => setSidebarOpen(true)}
        />

        <main className="app-content">
          <div className="app-container">{renderPage()}</div>
        </main>
      </div>
    </div>
  );
}
