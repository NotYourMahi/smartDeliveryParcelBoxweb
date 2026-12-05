export const PLACEHOLDER_OTPS = ['482916', '739204', '615830'];

export const INITIAL_OTP_VALIDITY_SECONDS = 300; // 05:00

export const DEVICE_STATUS_CARDS = [
  {
    id: 'esp32',
    label: 'ESP32 Connection',
    value: 'Offline',
    tone: 'danger',
    detail: 'Waiting for Wi-Fi / Firebase link',
    icon: 'wifi',
  },
  {
    id: 'door',
    label: 'Door Status',
    value: 'Locked',
    tone: 'info',
    detail: 'Solenoid latch engaged',
    icon: 'lock',
  },
  {
    id: 'box',
    label: 'Box Status',
    value: 'Secure',
    tone: 'success',
    detail: 'No tamper alert detected',
    icon: 'shield',
  },
];

export const RECENT_ACTIVITY = [
  {
    id: 'act-1',
    date: '05 Dec 2026',
    time: '02:45 PM',
    event: 'Parcel Box Unlocked (OTP Verified)',
    partner: 'BlueDart Express',
    status: 'Unlocked',
    tone: 'success',
  },
  {
    id: 'act-2',
    date: '05 Dec 2026',
    time: '11:20 AM',
    event: 'Incorrect OTP Entered on Keypad',
    partner: 'Unknown Attempt',
    status: 'Failed',
    tone: 'danger',
  },
  {
    id: 'act-3',
    date: '04 Dec 2026',
    time: '06:10 PM',
    event: 'Delivery OTP Expired Before Use',
    partner: 'Delhivery Courier',
    status: 'Expired',
    tone: 'warning',
  },
  {
    id: 'act-4',
    date: '04 Dec 2026',
    time: '01:05 PM',
    event: 'Parcel Placed & Door Relocked',
    partner: 'Amazon Logistics',
    status: 'Delivered',
    tone: 'success',
  },
  {
    id: 'act-5',
    date: '03 Dec 2026',
    time: '04:32 PM',
    event: 'Parcel Box Unlocked (OTP Verified)',
    partner: 'Ekart Delivery',
    status: 'Unlocked',
    tone: 'success',
  },
];

export const NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Placeholder Mode Active',
    description: 'Dashboard is running with sample data. ESP32 & Firebase are not linked yet.',
    time: 'Just now',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Box Door Relocked',
    description: 'Parcel box door confirmed locked after 02:45 PM delivery.',
    time: 'Today, 02:46 PM',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Invalid Keypad Entry',
    description: '1 failed OTP attempt recorded on keypad.',
    time: 'Today, 11:20 AM',
    unread: false,
  },
];

export const SAMPLE_OTP_LOGS = [
  {
    id: 'otp-1',
    code: '482916',
    createdAt: 'Today, 11:30 PM',
    expiresIn: '05:00',
    usage: 'Unused',
    status: 'Active',
    tone: 'success',
  },
  {
    id: 'otp-2',
    code: '903417',
    createdAt: 'Today, 02:40 PM',
    expiresIn: '00:00',
    usage: 'Used by BlueDart',
    status: 'Used',
    tone: 'info',
  },
  {
    id: 'otp-3',
    code: '517284',
    createdAt: '04 Dec, 06:05 PM',
    expiresIn: '00:00',
    usage: 'Timed out',
    status: 'Expired',
    tone: 'warning',
  },
];

export const HARDWARE_MODULES = [
  {
    id: 'hw-esp32',
    name: 'ESP32-WROOM-32 Microcontroller',
    role: 'Main Controller & Wi-Fi Client',
    status: 'Offline',
    tone: 'danger',
    reading: 'No active telemetry',
  },
  {
    id: 'hw-solenoid',
    name: '12V Solenoid Door Lock + Relay',
    role: 'Door Locking Actuator',
    status: 'Locked',
    tone: 'info',
    reading: 'Relay LOW (Normally Locked)',
  },
  {
    id: 'hw-keypad',
    name: '4x4 Matrix Keypad',
    role: 'Delivery Partner OTP Input',
    status: 'Standby',
    tone: 'neutral',
    reading: 'Awaiting controller sync',
  },
  {
    id: 'hw-reed',
    name: 'Magnetic Reed Switch',
    role: 'Door Open / Closed Sensor',
    status: 'Closed',
    tone: 'success',
    reading: 'Door sealed',
  },
  {
    id: 'hw-ir',
    name: 'IR / Ultrasonic Parcel Sensor',
    role: 'Interior Parcel Detection',
    status: 'Ready',
    tone: 'neutral',
    reading: 'Sample status: Empty',
  },
  {
    id: 'hw-power',
    name: 'Power Supply Unit (5V / 12V)',
    role: 'MCU & Solenoid Power Rail',
    status: 'Standby',
    tone: 'neutral',
    reading: 'External adapter mode',
  },
];
