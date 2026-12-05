import { useState } from 'react';
import './Pages.css';

export default function SettingsView({ ownerName, onUpdateOwnerName }) {
  const [nameInput, setNameInput] = useState(ownerName);
  const [boxLabel, setBoxLabel] = useState('Main Gate — Smart Parcel Box');
  const [validityWindow, setValidityWindow] = useState('5');
  const [autoRelock, setAutoRelock] = useState(true);
  const [failedOtpAlert, setFailedOtpAlert] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned) {
      onUpdateOwnerName(cleaned);
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="page-stack">
      <div className="page-header-block">
        <div>
          <h2 className="page-title">Settings</h2>
          <p className="page-subtitle">
            Configure owner profile, parcel box preferences, and alert behavior.
          </p>
        </div>
      </div>

      <form className="panel-card" onSubmit={handleSubmit}>
        <div className="panel-card-header">
          <div>
            <h3 className="panel-card-title">Box &amp; Owner Preferences</h3>
            <p className="panel-card-desc">
              Changes apply locally in the UI preview until backend persistence is connected.
            </p>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="owner-name-input" className="form-label">
              Owner Name
            </label>
            <input
              id="owner-name-input"
              type="text"
              className="form-input"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="box-label-input" className="form-label">
              Parcel Box Location Label
            </label>
            <input
              id="box-label-input"
              type="text"
              className="form-input"
              value={boxLabel}
              onChange={(e) => setBoxLabel(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="validity-select" className="form-label">
              Default OTP Validity
            </label>
            <select
              id="validity-select"
              className="form-select"
              value={validityWindow}
              onChange={(e) => setValidityWindow(e.target.value)}
            >
              <option value="5">05:00 minutes (Standard)</option>
              <option value="10">10:00 minutes</option>
              <option value="15">15:00 minutes</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="device-id-readonly" className="form-label">
              Hardware Unit ID
            </label>
            <input
              id="device-id-readonly"
              type="text"
              className="form-input"
              value="SPB-ECE-01"
              disabled
            />
          </div>
        </div>

        <div className="toggle-list" style={{ marginTop: '20px' }}>
          <div className="toggle-row">
            <div>
              <div className="toggle-title">Auto-Relock After Delivery</div>
              <div className="toggle-desc">
                Automatically re-engage solenoid lock 10 seconds after door closes.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={autoRelock}
              aria-label="Auto-Relock After Delivery"
              className={`switch-btn ${autoRelock ? 'switch-btn--on' : ''}`}
              onClick={() => setAutoRelock((prev) => !prev)}
            >
              <span className="switch-thumb" />
            </button>
          </div>

          <div className="toggle-row">
            <div>
              <div className="toggle-title">Invalid OTP Attempt Alert</div>
              <div className="toggle-desc">
                Notify dashboard when an incorrect OTP is entered on the keypad.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={failedOtpAlert}
              aria-label="Invalid OTP Attempt Alert"
              className={`switch-btn ${failedOtpAlert ? 'switch-btn--on' : ''}`}
              onClick={() => setFailedOtpAlert((prev) => !prev)}
            >
              <span className="switch-thumb" />
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save Preferences
          </button>
          {savedNotice && (
            <span className="save-feedback" role="status">
              Preferences updated locally.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
