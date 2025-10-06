const { Resend } = require("resend");

class EmailService {
  constructor() {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("⚠️  Resend API key not found. Email sending will fail.");
    }
    this.resend = new Resend(apiKey || "");
  }

  async testConnection() {
    try {
      console.log("Testing Resend API connection...");
      console.log(
        `API Key: ${
          process.env.RESEND_API_KEY
            ? "***" + process.env.RESEND_API_KEY.slice(-4)
            : "NOT SET"
        }`
      );
      console.log(`From Email: ${process.env.EMAIL_FROM}`);

      if (!process.env.RESEND_API_KEY) {
        throw new Error("RESEND_API_KEY is not set");
      }

      console.log("✓ Resend configuration looks good!");
      return true;
    } catch (error) {
      console.error("✗ Resend configuration failed:", error.message);
      throw new Error(`Resend setup failed: ${error.message}`);
    }
  }

  async sendEmail(to, subject, message) {
    if (!to) {
      throw new Error("Recipient email is required");
    }

    try {
      console.log(`Attempting to send email to ${to} via Resend...`);

      const { data, error } = await this.resend.emails.send({
        from: process.env.EMAIL_FROM || "onboarding@resend.dev",
        to: [to],
        subject: subject || "Message from GitHub Bot",
        html: this.formatEmailContent(message),
      });

      if (error) {
        throw new Error(error.message || "Resend API error");
      }

      console.log(`✓ Email sent successfully to ${to}: ${data.id}`);
      return { success: true, messageId: data.id };
    } catch (error) {
      console.error(`✗ Failed to send email to ${to}:`, error.message);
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
