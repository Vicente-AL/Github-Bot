const nodemailer = require("nodemailer");

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.warn("⚠️  Warning: SMTP credentials not found in .env file");
      console.warn("   Email sending will not work until you configure:");
      console.warn("   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS");
    }
  }

  async testConnection() {
    try {
      console.log("Testing SMTP connection with nodemailer...");
      console.log(`Host: ${process.env.SMTP_HOST || "smtp.gmail.com"}`);
      console.log(`Port: ${process.env.SMTP_PORT || "587"}`);
      console.log(`Secure: ${process.env.SMTP_SECURE || "false"}`);
      console.log(`User: ${process.env.SMTP_USER || "NOT SET"}`);

      await this.transporter.verify();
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

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: to,
      subject: subject || "Message from GitHub Bot",
      html: this.formatEmailContent(message),
    };

    try {
      console.log(`Attempting to send email to ${to} via SMTP...`);
      const info = await this.transporter.sendMail(mailOptions);
      console.log(`✓ Email sent successfully to ${to}: ${info.messageId}`);
      return info;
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
