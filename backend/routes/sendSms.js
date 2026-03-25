const express = require("express");
const axios = require("axios");

const router = express.Router();

const ACCOUNT_SID = process.env.TWILIO_SID;
const AUTH_TOKEN = process.env.TWILIO_TOKEN;
const MESSAGING_SERVICE_SID = process.env.TWILIO_MESSAGING_SERVICE_SID;

router.post("/send-sms", async (req, res) => {
  try {
    const { phone, message } = req.body;
    const toNumber = typeof phone === "string" && phone.trim().startsWith("+")
      ? phone.trim()
      : `+${String(phone || "").trim()}`;

    const response = await axios.post(
      `https://api.twilio.com/2010-04-01/Accounts/${ACCOUNT_SID}/Messages.json`,
      new URLSearchParams({
        To: toNumber,
        MessagingServiceSid: MESSAGING_SERVICE_SID,
        Body: message
      }),
      {
        auth: {
          username: ACCOUNT_SID,
          password: AUTH_TOKEN
        }
      }
    );

    console.log("Twilio response:", response.data);

    res.json({
      success: true,
      data: response.data
    });
  } catch (error) {
    console.log("TWILIO ERROR:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: "SMS sending failed"
    });
  }
});

module.exports = router;

