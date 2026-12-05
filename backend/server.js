const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: [
        "https://smart-parcel-box-flax.vercel.app",
        "http://localhost:5173"
    ]
}));

app.use(express.json());

// Temporary storage for project testing
let currentOTP = null;
let deviceStatus = {
    esp32: "Offline",
    door: "Locked",
    box: "Secure",
    lockActive: false,
    doorOpen: false
};

let activity = [];

// Check whether the server is running
app.get("/api/health", (req, res) => {
    res.json({ message: "Smart Parcel Box Backend Running" });
});

// ESP32 sends a new OTP
app.post("/api/device/otp", (req, res) => {
    const deviceKey = req.headers["x-device-key"];

    if (deviceKey !== process.env.DEVICE_KEY) {
        return res.status(401).json({ error: "Unauthorized device" });
    }

    const { deviceId, otp } = req.body;

    if (!deviceId || !/^\d{6}$/.test(String(otp))) {
        return res.status(400).json({ error: "Invalid device ID or OTP" });
    }

    currentOTP = {
        code: String(otp),
        deviceId,
        createdAt: new Date().toISOString(),
        status: "Active"
    };

    activity.unshift({
        id: Date.now(),
        event: "New OTP Generated",
        time: new Date().toISOString(),
        status: "Active"
    });

    res.json({ success: true, message: "OTP received successfully" });
});

// ESP32 sends device events
app.post("/api/device/events", (req, res) => {
    const deviceKey = req.headers["x-device-key"];

    if (deviceKey !== process.env.DEVICE_KEY) {
        return res.status(401).json({ error: "Unauthorized device" });
    }

    const {
        deviceId,
        event,
        doorOpen,
        lockActive,
        wrongAttempts
    } = req.body;

    if (!deviceId || !event) {
        return res.status(400).json({ error: "Missing event information" });
    }

    deviceStatus.esp32 = "Online";
    deviceStatus.doorOpen = Boolean(doorOpen);
    deviceStatus.lockActive = Boolean(lockActive);
    deviceStatus.door = doorOpen ? "Open" : "Closed";
    deviceStatus.box = doorOpen ? "Door Open" : "Secure";

    if (event === "ACCESS_GRANTED" && currentOTP) {
        currentOTP.status = "Used";
    }

    activity.unshift({
        id: Date.now(),
        event,
        time: new Date().toISOString(),
        status: "Recorded",
        wrongAttempts: wrongAttempts ?? 0
    });

    activity = activity.slice(0, 50);

    res.json({ success: true, message: "Event received" });
});

// Website requests dashboard information
app.get("/api/dashboard", (req, res) => {
    res.json({
        otp: currentOTP,
        deviceStatus,
        activity
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Parcel Box backend running on port ${PORT}`);
});