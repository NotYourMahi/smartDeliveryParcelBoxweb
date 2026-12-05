import OtpCard from '../components/OtpCard';
import { SAMPLE_OTP_LOGS } from '../data/sampleData';
import './Pages.css';

export default function OtpManagementView({
  otp,
  secondsLeft,
  onRegenerateOtp,
  otpHelperMessage,
}) {
  return (
    <div className="page-stack">
      <div className="page-header-block">
        <div>
          <h2 className="page-title">OTP Management</h2>
          <p className="page-subtitle">
            View the active delivery passcode and inspect sample OTP lifecycle logs.
          </p>
        </div>
      </div>

      <OtpCard
        otp={otp}
        secondsLeft={secondsLeft}
        isActive={secondsLeft > 0}
        onRegenerate={onRegenerateOtp}
        helperMessage={otpHelperMessage}
      />

      <section className="panel-card">
        <div className="panel-card-header">
          <div>
            <h3 className="panel-card-title">Sample OTP History</h3>
            <p className="panel-card-desc">
              Placeholder log showing how OTP states will appear once backend sync is enabled.
            </p>
          </div>
        </div>

        <div className="activity-table-wrapper">
          <table className="activity-table">
            <thead>
              <tr>
                <th>OTP Code</th>
                <th>Issued At</th>
                <th>Validity</th>
                <th>Usage Note</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_OTP_LOGS.map((row, index) => (
                <tr key={row.id}>
                  <td>
                    <span className="otp-code-pill">
                      {index === 0 ? otp : row.code}
                    </span>
                  </td>
                  <td className="activity-cell-mono">{row.createdAt}</td>
                  <td className="activity-cell-mono">{row.expiresIn}</td>
                  <td>{row.usage}</td>
                  <td>
                    <span className={`status-badge status-badge--${row.tone}`}>
                      <span className="status-dot" />
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
