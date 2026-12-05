import { useState } from 'react';
import { CheckIcon, ClockIcon, CopyIcon, KeyIcon, RefreshIcon } from './Icons';
import './OtpCard.css';

function formatCountdown(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function OtpCard({
  otp,
  secondsLeft,
  isActive = true,
  onRegenerate,
  helperMessage,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(otp);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const digits = otp.split('');

  return (
    <section className="otp-hero-card" aria-labelledby="otp-heading">
      <div className="otp-hero-top">
        <div className="otp-heading-block">
          <div className="otp-eyebrow">
            <KeyIcon className="otp-eyebrow-icon" />
            <span>Delivery Access Passcode</span>
          </div>
          <h2 id="otp-heading" className="otp-title">
            Your Delivery OTP
          </h2>
          <p className="otp-instruction">
            Share this OTP with your delivery partner to unlock the parcel box.
          </p>
        </div>

        <div className="otp-meta-pills">
          <span
            className={`status-badge ${
              isActive ? 'status-badge--success' : 'status-badge--warning'
            }`}
          >
            <span className="status-dot" />
            {isActive ? 'Active' : 'Expired'}
          </span>

          <div className="otp-timer-pill" aria-label="OTP validity countdown">
            <ClockIcon className="otp-timer-icon" />
            <span className="otp-timer-label">Valid for</span>
            <span className="otp-timer-value">{formatCountdown(secondsLeft)}</span>
          </div>
        </div>
      </div>

      <div className="otp-display-panel">
        <div className="otp-digits-row" aria-label={`One-time password ${digits.join(' ')}`}>
          {digits.map((digit, index) => (
            <span key={index} className="otp-digit-box">
              {digit}
            </span>
          ))}
        </div>

        <div className="otp-actions">
          <button
            type="button"
            className="otp-btn otp-btn--primary"
            onClick={handleCopy}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>{copied ? 'OTP Copied' : 'Copy OTP'}</span>
          </button>

          <button
            type="button"
            className="otp-btn otp-btn--secondary"
            onClick={onRegenerate}
          >
            <RefreshIcon />
            <span>Regenerate OTP</span>
          </button>
        </div>
      </div>

      <div className="otp-hero-footer">
        <span className="otp-footer-note">
          {helperMessage || 'Single-use placeholder OTP (ESP32 & Firebase sync not connected yet).'}
        </span>
        <span className="otp-footer-box-id">Box ID: SPB-ECE-01</span>
      </div>
    </section>
  );
}
