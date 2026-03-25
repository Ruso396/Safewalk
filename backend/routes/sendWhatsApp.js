const express = require("express");
const router = express.Router();
const client = require("../whatsappClient");

router.post("/send-whatsapp", async (req, res) => {
  try {
    const receiverNumber = req.body.phone;

    if (!receiverNumber) {
      return res.status(400).json({
        success: false,
        error: "Phone number required",
      });
    }

    // whatsapp-web.js chatId expects digits only (no '+' sign)
    const receiverDigits = String(receiverNumber).replace(/[^0-9]/g, '');
    if (!receiverDigits) {
      return res.status(400).json({
        success: false,
        error: "Phone number required",
      });
    }

    const chatId = `${receiverDigits}@c.us`;

    const location = req.body.location || "";

    const message = `🚨 EMERGENCY ALERT 🚨

I need help.

Location:
${location}

Save Me.`;

    await client.sendMessage(chatId, message);

    res.json({
      success: true,
      message: "WhatsApp emergency message sent",
    });
  } catch (error) {
    console.error("WhatsApp send error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;

