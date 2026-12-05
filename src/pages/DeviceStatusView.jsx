import StatusCard from '../components/StatusCard';
import { DEVICE_STATUS_CARDS, HARDWARE_MODULES } from '../data/sampleData';
import './Pages.css';

export default function DeviceStatusView({
  deviceStatusCards = DEVICE_STATUS_CARDS,
}) {
  const espCard = deviceStatusCards.find((c) => c.id === 'esp32') || deviceStatusCards[0];

  return (
    <div className="page-stack">
      <div className="page-header-block">
        <div>
          <h2 className="page-title">Device Status</h2>
          <p className="page-subtitle">
            Hardware telemetry overview for Unit #SPB-ECE-01.
          </p>
        </div>
        <span className={`status-badge status-badge--${espCard.tone}`}>
          <span className="status-dot" />
          ESP32 {espCard.value}
        </span>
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

      <section className="panel-card">
        <div className="panel-card-header">
          <div>
            <h3 className="panel-card-title">Connected Hardware Modules</h3>
            <p className="panel-card-desc">
              ECE prototype subsystem states prior to live ESP32 &amp; Firebase integration.
            </p>
          </div>
        </div>

        <div className="hardware-grid">
          {HARDWARE_MODULES.map((mod) => (
            <article key={mod.id} className="hardware-item">
              <div className="hardware-item-top">
                <div>
                  <h4 className="hardware-name">{mod.name}</h4>
                  <p className="hardware-role">{mod.role}</p>
                </div>
                <span className={`status-badge status-badge--${mod.tone}`}>
                  <span className="status-dot" />
                  {mod.status}
                </span>
              </div>
              <p className="hardware-reading">{mod.reading}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
