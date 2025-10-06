const emailjs = require("emailjs");

class EmailService {
  constructor() {
    this.server = null;

    // Initialize SMTP server
    try {
      this.server = emailjs.server.connect({
        user: process.env.SMTP_USER,
        password: process.env.SMTP_PASS,
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        ssl: process.env.SMTP_SECURE === "true",
        tls: process.env.SMTP_SECURE !== "true",
      });

      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.warn("⚠️  Warning: SMTP credentials not found in .env file");
        console.warn("   Email sending will not work until you configure SMTP");
      }
    } catch (error) {
      console.error("Failed to initialize email server:", error.message);
    }
  }

  async testConnection() {
    try {
      console.log("Testing SMTP connection with emailjs...");
      console.log(`Host: ${process.env.SMTP_HOST || "smtp.gmail.com"}`);
      console.log(`Port: ${process.env.SMTP_PORT || "587"}`);
      console.log(`User: ${process.env.SMTP_USER}`);

      if (!this.server) {
        throw new Error("Email server not initialized");
      }

      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        throw new Error("SMTP credentials not configured");
      }

      console.log("✓ SMTP configuration looks good!");
      console.log("  (Note: emailjs doesn't test connection until sending)");
      return true;
    } catch (error) {
      console.error("✗ SMTP configuration failed:", error.message);
      throw new Error(`SMTP setup failed: ${error.message}`);
    }
  }

  async sendEmail(to, subject, message) {
    if (!to) {
      throw new Error("Recipient email is required");
    }

    if (!this.server) {
      throw new Error("Email server not initialized");
    }

    return new Promise((resolve, reject) => {
      console.log(`Attempting to send email to ${to} via SMTP...`);

      this.server.send(
        {
          text: message,
          from: process.env.SMTP_USER,
          to: to,
          subject: subject || "Message from GitHub Bot",
          attachment: [
            {
              data: this.formatEmailContent(message),
              alternative: true,
            },
          ],
        },
        (err, info) => {
          if (err) {
            console.error(`✗ Failed to send email to ${to}:`, err.message);
            reject(new Error(`Failed to send email to ${to}: ${err.message}`));
          } else {
            console.log(`✓ Email sent successfully to ${to}`);
            resolve({ success: true, messageId: info.header?.["message-id"] });
          }
        }
      );
    });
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
