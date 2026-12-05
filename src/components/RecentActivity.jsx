import './RecentActivity.css';

export default function RecentActivity({
  items,
  title = 'Recent Activity',
  subtitle = 'Latest parcel box delivery and keypad attempts',
  onViewAll,
}) {
  return (
    <section className="activity-card" aria-labelledby="recent-activity-heading">
      <div className="activity-header">
        <div>
          <h3 id="recent-activity-heading" className="activity-title">
            {title}
          </h3>
          {subtitle && <p className="activity-subtitle">{subtitle}</p>}
        </div>

        {onViewAll && (
          <button type="button" className="activity-view-btn" onClick={onViewAll}>
            View full history
          </button>
        )}
      </div>

      <div className="activity-table-wrapper">
        <table className="activity-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Event</th>
              <th>Delivery Partner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="activity-cell-mono">{item.date}</td>
                <td className="activity-cell-mono">{item.time}</td>
                <td className="activity-cell-event">{item.event}</td>
                <td className="activity-cell-partner">{item.partner}</td>
                <td>
                  <span className={`status-badge status-badge--${item.tone}`}>
                    <span className="status-dot" />
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
