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
  DEVICE_STATUS_CARDS,
  INITIAL_OTP_VALIDITY_SECONDS,
  NOTIFICATIONS,
  PLACEHOLDER_OTPS,
  RECENT_ACTIVITY,
} from './data/sampleData';
import './App.css';

const DASHBOARD_API_URL = 'https://smart-parcel-box-backend.onrender.com/api/dashboard';
const POLL_INTERVAL_MS = 5000;

function mapDeviceStatusCards(deviceStatus) {
  if (!deviceStatus) return DEVICE_STATUS_CARDS;

  const esp32State = deviceStatus.esp32 || 'Offline';
  const doorState = deviceStatus.door || 'Locked';
  const boxState = deviceStatus.box || 'Secure';

  return [
    {
      id: 'esp32',
      label: 'ESP32 Connection',
      value: esp32State,
      tone: esp32State === 'Online' ? 'success' : 'danger',
      detail:
        esp32State === 'Online'
          ? 'Connected to backend server'
          : 'Waiting for Wi-Fi / backend link',
      icon: 'wifi',
    },
    {
      id: 'door',
      label: 'Door Status',
      value: doorState,
      tone: doorState === 'Open' ? 'warning' : 'info',
      detail: deviceStatus.lockActive
        ? 'Solenoid latch unlocked'
        : 'Solenoid latch engaged',
      icon: 'lock',
    },
    {
      id: 'box',
      label: 'Box Status',
      value: boxState,
      tone: deviceStatus.doorOpen ? 'warning' : 'success',
      detail: deviceStatus.doorOpen
        ? 'Parcel box door currently open'
        : 'No tamper alert detected',
      icon: 'shield',
    },
  ];
}

function mapActivityItems(activityList) {
  if (!Array.isArray(activityList) || activityList.length === 0) {
    return RECENT_ACTIVITY;
  }

  return activityList.map((item, index) => {
    const parsedDate = item.time ? new Date(item.time) : null;
    const isValidDate = parsedDate && !Number.isNaN(parsedDate.getTime());

    const date = isValidDate
      ? parsedDate.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : '—';
    const time = isValidDate
      ? parsedDate.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        })
      : '—';

    const status = item.status || 'Recorded';
    let tone = 'info';
    if (status === 'Active' || status === 'Unlocked' || status === 'Delivered') {
      tone = 'success';
    } else if (status === 'Failed') {
      tone = 'danger';
    } else if (status === 'Expired') {
      tone = 'warning';
    }

    return {
      id: item.id ?? `backend-act-${index}`,
      date,
      time,
      event: item.event || 'Device Event',
      partner: item.wrongAttempts ? `Wrong attempts: ${item.wrongAttempts}` : 'ESP32 Hardware',
      status,
      tone,
    };
  });
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [ownerName, setOwnerName] = useState('Aarav Sharma');
  const [otpIndex, setOtpIndex] = useState(0);
  const [backendOtp, setBackendOtp] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_OTP_VALIDITY_SECONDS);
  const [otpHelperMessage, setOtpHelperMessage] = useState('');
  const [deviceStatusCards, setDeviceStatusCards] = useState(DEVICE_STATUS_CARDS);
  const [activityItems, setActivityItems] = useState(RECENT_ACTIVITY);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const currentOtp = backendOtp || PLACEHOLDER_OTPS[otpIndex];

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDashboard() {
      try {
        const response = await fetch(DASHBOARD_API_URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Backend responded with status ${response.status}`);
        }

        const data = await response.json();

        if (data?.otp && data.otp.code) {
          setBackendOtp(String(data.otp.code));
          if (data.otp.status === 'Used' || data.otp.status === 'Expired') {
            setSecondsLeft(0);
          } else if (data.otp.createdAt) {
            const elapsed = Math.floor(
              (Date.now() - Date.parse(data.otp.createdAt)) / 1000
            );
            const remaining = Math.max(
              0,
              INITIAL_OTP_VALIDITY_SECONDS - Math.max(0, elapsed)
            );
            setSecondsLeft(
              Number.isFinite(remaining) ? remaining : INITIAL_OTP_VALIDITY_SECONDS
            );
          }
          setOtpHelperMessage(
            `Live OTP synced from backend (Status: ${data.otp.status || 'Active'}).`
          );
        } else {
          setBackendOtp(null);
          setOtpHelperMessage(
            'Fallback placeholder OTP active (no live OTP generated on backend yet).'
          );
        }

        if (data?.deviceStatus) {
          setDeviceStatusCards(mapDeviceStatusCards(data.deviceStatus));
        }

        if (Array.isArray(data?.activity) && data.activity.length > 0) {
          setActivityItems(mapActivityItems(data.activity));
        }
      } catch (error) {
        if (error.name === 'AbortError') return;
        console.error('Failed to fetch dashboard data:', error);
        setOtpHelperMessage(
          'Backend temporarily unavailable — showing fallback data.'
        );
      }
    }

    fetchDashboard();

    const intervalId = setInterval(() => {
      fetchDashboard();
    }, POLL_INTERVAL_MS);

    return () => {
      controller.abort();
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleRegenerateOtp = () => {
    setBackendOtp(null);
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
        return <DeliveryHistoryView activityItems={activityItems} />;
      case 'device':
        return <DeviceStatusView deviceStatusCards={deviceStatusCards} />;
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
            deviceStatusCards={deviceStatusCards}
            activityItems={activityItems}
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
