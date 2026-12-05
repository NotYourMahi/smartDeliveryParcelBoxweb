import { useState } from 'react';
import RecentActivity from '../components/RecentActivity';
import { RECENT_ACTIVITY } from '../data/sampleData';
import './Pages.css';

const FILTERS = ['All', 'Unlocked', 'Delivered', 'Failed', 'Expired'];

export default function DeliveryHistoryView({
  activityItems = RECENT_ACTIVITY,
}) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filteredItems = activityItems.filter((item) => {
    const matchesStatus =
      selectedFilter === 'All' || item.status === selectedFilter;
    const normalizedQuery = query.trim().toLowerCase();
    const matchesSearch =
      !normalizedQuery ||
      item.event.toLowerCase().includes(normalizedQuery) ||
      item.partner.toLowerCase().includes(normalizedQuery) ||
      item.date.toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="page-stack">
      <div className="page-header-block">
        <div>
          <h2 className="page-title">Delivery History</h2>
          <p className="page-subtitle">
            Sample log of parcel deliveries, keypad unlocks, and expired OTP events.
          </p>
        </div>
      </div>

      <div className="panel-card">
        <div className="filter-bar">
          <div className="filter-pills" role="group" aria-label="Filter delivery events">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-pill ${
                  selectedFilter === filter ? 'filter-pill--active' : ''
                }`}
                onClick={() => setSelectedFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="search-input"
            placeholder="Search courier or event..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search delivery history"
          />
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <RecentActivity
          items={filteredItems}
          title={`Delivery Events (${filteredItems.length})`}
          subtitle="Showing sample placeholder records"
        />
      ) : (
        <div className="panel-card">
          <p className="page-subtitle">
            No matching delivery records found for the selected filter.
          </p>
        </div>
      )}
    </div>
  );
}
