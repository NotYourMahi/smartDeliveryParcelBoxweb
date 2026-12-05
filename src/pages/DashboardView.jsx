import OtpCard from '../components/OtpCard';
import StatusCard from '../components/StatusCard';
import RecentActivity from '../components/RecentActivity';
import { DEVICE_STATUS_CARDS, RECENT_ACTIVITY } from '../data/sampleData';
import './DashboardView.css';

export default function DashboardView({
  otp,
  secondsLeft,
  onRegenerateOtp,
  otpHelperMessage,
  deviceStatusCards = DEVICE_STATUS_CARDS,
  activityItems = RECENT_ACTIVITY,
  onNavigate,
}) {
  return (
    <div className="dashboard-view">
      {/* 1. Prominent Hero OTP Card — immediate above-the-fold focus */}
      <OtpCard
        otp={otp}
        secondsLeft={secondsLeft}
        isActive={secondsLeft > 0}
        onRegenerate={onRegenerateOtp}
        helperMessage={otpHelperMessage}
      />

      {/* 2. Device Status Summary Cards */}
      <section aria-labelledby="device-overview-heading">
        <div className="section-heading-row">
          <h2 id="device-overview-heading" className="section-heading">
            Device Status
          </h2>
          <button
            type="button"
            className="section-link-btn"
            onClick={() => onNavigate('device')}
          >
            Hardware details
          </button>
        </div>

        <div className="status-cards-grid">
          {deviceStatusCards.map((card) => (
            <StatusCard
              key={card.id}
              label={card.label}
              value={card.value}
              tone={card.tone}
              detail={card.detail}
              icon={card.icon}
            />
          ))}
        </div>
      </section>

      {/* 3. Recent Activity */}
      <RecentActivity
        items={activityItems.slice(0, 4)}
        onViewAll={() => onNavigate('history')}
      />
    </div>
  );
}
