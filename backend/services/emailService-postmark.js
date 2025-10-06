const postmark = require("postmark");

class EmailService {
  constructor() {
    const apiKey = process.env.POSTMARK_API_KEY;
    if (!apiKey) {
      console.warn("⚠️  Warning: POSTMARK_API_KEY not found in .env file");
      console.warn("   Email sending will not work until you:");
      console.warn("   1. Sign up at https://postmarkapp.com (free trial)");
      console.warn("   2. Get your Server API Token");
      console.warn("   3. Add POSTMARK_API_KEY=your_key to backend/.env");
    }
    this.client = new postmark.ServerClient(apiKey || "");
  }

  async testConnection() {
    try {
      console.log("Testing Postmark API connection...");
      console.log(
        `API Key: ${
          process.env.POSTMARK_API_KEY
            ? "✓ Set (***" + process.env.POSTMARK_API_KEY.slice(-4) + ")"
            : "✗ NOT SET"
        }`
      );
      console.log(
        `From Email: ${process.env.EMAIL_FROM || "your-email@example.com"}`
      );

      if (!process.env.POSTMARK_API_KEY) {
        throw new Error("POSTMARK_API_KEY is not set in .env file");
      }

      if (!process.env.EMAIL_FROM) {
        throw new Error("EMAIL_FROM is not set in .env file");
      }

      console.log("✓ Postmark API configuration looks good!");
      console.log(
        "  (Note: Make sure EMAIL_FROM is verified in Postmark dashboard)"
      );
      return true;
    } catch (error) {
      console.error("✗ Postmark configuration failed:", error.message);
      throw new Error(`Postmark setup failed: ${error.message}`);
    }
  }

  async sendEmail(to, subject, message) {
    if (!to) {
      throw new Error("Recipient email is required");
    }

    try {
      console.log(`Attempting to send email to ${to} via Postmark API...`);

      const result = await this.client.sendEmail({
        From: process.env.EMAIL_FROM,
        To: to,
        Subject: subject || "Message from GitHub Bot",
        HtmlBody: this.formatEmailContent(message),
        MessageStream: "outbound",
      });

      console.log(
        `✓ Email sent successfully to ${to} (ID: ${result.MessageID})`
      );
      return { success: true, messageId: result.MessageID };
    } catch (error) {
      console.error(`✗ Failed to send email to ${to}:`, error.message);
      if (error.body) {
        console.error("Postmark error details:", error.body);
      }
      throw new Error(`Failed to send email to ${to}: ${error.message}`);
    }
  }

  async sendBulkEmails(recipients, subject, message) {
    const results = [];

    for (const recipient of recipients) {
      try {
        if (recipient.email) {
          await this.sendEmail(recipient.email, subject, message);
          results.push({
            username: recipient.username,
            email: recipient.email,
            status: "success",
          });
        } else {
          results.push({
            username: recipient.username,
            email: null,
            status: "skipped",
            reason: "No email available",
          });
        }
      } catch (error) {
        results.push({
          username: recipient.username,
          email: recipient.email,
          status: "failed",
          error: error.message,
        });
      }
    }

    return results;
  }

  formatEmailContent(message) {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0;">
          <h2 style="color: white; margin: 0;">Message from GitHub Bot</h2>
        </div>
        <div style="background: #f7f7f7; padding: 30px; border-radius: 0 0 10px 10px;">
          <div style="background: white; padding: 20px; border-radius: 5px; border-left: 4px solid #667eea;">
            ${message.replace(/\n/g, "<br>")}
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px; text-align: center;">
            This is an automated message sent via GitHub Bot
          </p>
        </div>
      </div>
    `;
  }
}

module.exports = new EmailService();
