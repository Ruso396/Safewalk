const express = require("express");
const router = express.Router();
const client = require("../whatsappClient");

router.post("/send-whatsapp", async (req, res) => {
  try {
    // Receiver must include country code (India: 91)
    const receiverNumber = "919585353354";
    const chatId = `${receiverNumber}@c.us`;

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

