import { LockIcon, ShieldCheckIcon, WifiOffIcon } from './Icons';
import './StatusCard.css';

const ICON_MAP = {
  wifi: WifiOffIcon,
  lock: LockIcon,
  shield: ShieldCheckIcon,
};

export default function StatusCard({ label, value, tone = 'neutral', detail, icon }) {
  const IconComponent = ICON_MAP[icon] || ShieldCheckIcon;

  return (
    <article className="status-card">
      <div className="status-card-top">
        <div className={`status-card-icon status-card-icon--${tone}`}>
          <IconComponent />
        </div>
        <span className={`status-badge status-badge--${tone}`}>
          <span className="status-dot" />
          {value}
        </span>
      </div>

      <div className="status-card-body">
        <h3 className="status-card-label">{label}</h3>
        <p className="status-card-value">{value}</p>
        {detail && <p className="status-card-detail">{detail}</p>}
      </div>
    </article>
  );
}
