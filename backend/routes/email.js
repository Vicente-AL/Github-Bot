const express = require("express");
const router = express.Router();
const emailService = require("../services/emailService");

// Send email
router.post("/send", async (req, res) => {
  try {
    const { to, subject, message, recipients } = req.body;

    // Validate input
    if (recipients && Array.isArray(recipients) && recipients.length > 0) {
      // Bulk send
      const results = await emailService.sendBulkEmails(
        recipients,
        subject,
        message
      );
      res.json({
        success: true,
        message: "Emails sent successfully",
        results,
      });
    } else if (to && subject && message) {
      // Single send
      await emailService.sendEmail(to, subject, message);
      res.json({
        success: true,
        message: "Email sent successfully",
      });
    } else {
      res.status(400).json({
        error:
          "Invalid request. Provide either (to, subject, message) or (recipients, subject, message)",
      });
    }
  } catch (error) {
    res.status(500).json({
      error: "Failed to send email",
      message: error.message,
    });
  }
});

// Test SMTP configuration
router.get("/test", async (req, res) => {
  try {
    await emailService.testConnection();
    res.json({ success: true, message: "SMTP connection is working" });
  } catch (error) {
    res.status(500).json({
      error: "SMTP connection failed",
      message: error.message,
    });
  }
});

module.exports = router;
