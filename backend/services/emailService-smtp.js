const smtp = require("smtp-client");

class EmailService {
  constructor() {
    this.config = {
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    };

    if (!this.config.user || !this.config.pass) {
      console.warn("⚠️  Warning: SMTP credentials not found in .env file");
      console.warn("   Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS");
    }
  }

  async testConnection() {
    try {
      console.log("Testing SMTP connection with smtp-client...");
      console.log(`Host: ${this.config.host}`);
      console.log(`Port: ${this.config.port}`);
      console.log(`Pass: ${this.config.pass}`);
      console.log(`Secure: ${this.config.secure}`);
      console.log(`User: ${this.config.user || "NOT SET"}`);

      if (!this.config.user || !this.config.pass) {
        throw new Error("SMTP credentials not configured");
      }

      // Create client and test connection
      const client = new smtp.SMTPClient({
        host: this.config.host,
        port: this.config.port,
        secure: this.config.secure,
      });

      await client.connect();
      await client.greet({ hostname: "localhost" });
      await client.authPlain(this.config.user, this.config.pass);
      await client.quit();

      console.log("✓ SMTP connection successful!");
      return true;
    } catch (error) {
      console.error("✗ SMTP connection failed:", error.message);
      throw new Error(`SMTP connection failed: ${error.message}`);
    }
  }

  async sendEmail(to, subject, message) {
    if (!to) {
      throw new Error("Recipient email is required");
    }

    const client = new smtp.SMTPClient({
      host: this.config.host,
      port: this.config.port,
      secure: this.config.secure,
    });

    try {
      console.log(`Attempting to send email to ${to} via SMTP...`);

      // Connect and authenticate
      await client.connect();
      await client.greet({ hostname: "localhost" });
      await client.authPlain(this.config.user, this.config.pass);

      // Send email
      await client.mail({ from: this.config.user });
      await client.rcpt({ to: to });
      await client.data(this.buildEmail(to, subject, message));
      await client.quit();

      console.log(`✓ Email sent successfully to ${to}`);
      return { success: true, messageId: Date.now().toString() };
    } catch (error) {
      console.error(`✗ Failed to send email to ${to}:`, error.message);
      throw new Error(`Failed to send email to ${to}: ${error.message}`);
    }
  }

  buildEmail(to, subject, message) {
    const boundary = "----=_Part_" + Date.now();
    const htmlContent = this.formatEmailContent(message);

    return [
      `From: ${this.config.user}`,
      `To: ${to}`,
      `Subject: ${subject || "Message from GitHub Bot"}`,
      `MIME-Version: 1.0`,
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      ``,
      `--${boundary}`,
      `Content-Type: text/plain; charset=utf-8`,
      ``,
      message,
      ``,
      `--${boundary}`,
      `Content-Type: text/html; charset=utf-8`,
      ``,
      htmlContent,
      ``,
      `--${boundary}--`,
    ].join("\r\n");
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
