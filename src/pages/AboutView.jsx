import './Pages.css';

const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'OTP Issued',
    desc: 'Owner shares the 6-digit delivery OTP displayed on the Smart Parcel Box dashboard.',
  },
  {
    step: '2',
    title: 'Keypad Entry',
    desc: 'Delivery partner enters the 6-digit code on the box 4x4 matrix keypad.',
  },
  {
    step: '3',
    title: 'ESP32 Verification',
    desc: 'ESP32 validates the passcode and triggers the 12V relay to unlock the solenoid latch.',
  },
  {
    step: '4',
    title: 'Secure Relock',
    desc: 'Reed switch confirms door closure, box locks automatically, and status updates on web UI.',
  },
];

export default function AboutView() {
  return (
    <div className="page-stack">
      <div className="page-header-block">
        <div>
          <h2 className="page-title">About Smart Parcel &amp; Delivery Box</h2>
          <p className="page-subtitle">
            College Electronics &amp; Communication Engineering (ECE) Hardware + IoT Web Project.
          </p>
        </div>
      </div>

      <section className="panel-card">
        <div className="panel-card-header">
          <div>
            <h3 className="panel-card-title">Project Overview</h3>
            <p className="panel-card-desc">
              Secure unattended parcel reception using time-limited OTP verification and embedded control.
            </p>
          </div>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: 1.65 }}>
          The <strong>Smart Parcel &amp; Delivery Box</strong> solves missed deliveries and doorstep parcel
          theft by letting homeowners grant temporary, single-use access to delivery personnel. An
          ESP32 microcontroller interfaces with a keypad, solenoid lock, and door sensors, while this
          React dashboard gives the owner real-time visibility into the active OTP, device health, and
          delivery attempts.
        </p>
      </section>

      <section className="panel-card">
        <div className="panel-card-header">
          <div>
            <h3 className="panel-card-title">System Workflow</h3>
            <p className="panel-card-desc">
              End-to-end delivery unlock cycle between the web interface and hardware box.
            </p>
          </div>
        </div>

        <div className="about-flow-grid">
          {WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="about-step-card">
              <span className="about-step-num">{item.step}</span>
              <h4 className="about-step-title">{item.title}</h4>
              <p className="about-step-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
