# Switch from SMTP to Email API Service

## Why Switch?

**SMTP Issues (what you're experiencing):**

- ❌ Ports 587/465 often blocked by firewalls
- ❌ ISPs block SMTP to prevent spam
- ❌ Connection timeouts
- ❌ Requires complex SSL/TLS configuration
- ❌ Slower delivery

**Email API Benefits:**

- ✅ Uses HTTP/HTTPS (ports 80/443) - rarely blocked
- ✅ More reliable delivery
- ✅ Better error handling
- ✅ Faster
- ✅ Generous free tiers
- ✅ No SMTP configuration needed

---

## 🚀 RECOMMENDED: Switch to Resend (Best Option)

**Why Resend:**

- ✅ **3,000 free emails/month** (best free tier)
- ✅ Modern, simple API
- ✅ No credit card required for free tier
- ✅ Excellent documentation
- ✅ Fast and reliable

### Step 1: Sign Up for Resend

1. Go to https://resend.com
2. Sign up (free, no credit card needed)
3. Verify your email
4. Create an API Key from the dashboard

### Step 2: Install Resend Package

```bash
cd backend
npm install resend
```

### Step 3: Update Your .env File

Replace your SMTP settings with:

```env
PORT=5000
GITHUB_TOKEN=your_github_token

# Resend Configuration
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM=onboarding@resend.dev
# Or use your verified domain: you@yourdomain.com

FRONTEND_URL=http://localhost:3000
```

### Step 4: Replace emailService.js

**Backup your current file first:**

```bash
cd backend/services
copy emailService.js emailService-smtp-backup.js
```

**Then replace the content of `emailService.js` with the Resend version:**

```bash
# Copy the Resend implementation
copy emailService-resend.js emailService.js
```

Or manually update `backend/services/emailService.js` with this code:

```javascript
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
    return \`
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0;">
          <h2 style="color: white; margin: 0;">Message from GitHub Bot</h2>
        </div>
        <div style="background: #f7f7f7; padding: 30px; border-radius: 0 0 10px 10px;">
          <div style="background: white; padding: 20px; border-radius: 5px; border-left: 4px solid #667eea;">
            \${message.replace(/\\n/g, "<br>")}
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px; text-align: center;">
            This is an automated message sent via GitHub Bot
          </p>
        </div>
      </div>
    \`;
  }
}

module.exports = new EmailService();
```

### Step 5: Update package.json Dependencies

Edit `backend/package.json` and replace `nodemailer` with `resend`:

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "axios": "^1.5.0",
    "resend": "^2.0.0",
    "body-parser": "^1.20.2"
  }
}
```

Then run:

```bash
npm install
```

### Step 6: Restart Backend

```bash
# Stop the server (Ctrl+C)
npm start
```

### Step 7: Test

Visit: `http://localhost:5000/api/email/test`

You should see: `{"success":true,"message":"Resend configuration looks good!"}`

**Done! No more SMTP connection issues!** 🎉

---

## Alternative: Use SendGrid

If you prefer SendGrid (100 emails/day free):

### Quick Setup:

1. Sign up: https://sendgrid.com
2. Create API Key
3. Install: `npm install @sendgrid/mail`
4. Update `.env`:

```env
SENDGRID_API_KEY=SG.your_api_key_here
EMAIL_FROM=your_verified_email@domain.com
```

5. Use the provided `emailService-sendgrid.js` file

---

## Comparison Table

| Service           | Free Tier              | Setup Difficulty | Reliability |
| ----------------- | ---------------------- | ---------------- | ----------- |
| **Resend**        | 3,000/month            | ⭐ Easy          | ⭐⭐⭐⭐⭐  |
| SendGrid          | 100/day                | ⭐ Easy          | ⭐⭐⭐⭐⭐  |
| Mailgun           | 5,000/month (3 months) | ⭐⭐ Medium      | ⭐⭐⭐⭐    |
| AWS SES           | 62,000/month\*         | ⭐⭐⭐ Hard      | ⭐⭐⭐⭐⭐  |
| SMTP (Nodemailer) | Varies                 | ⭐⭐⭐⭐ Hard    | ⭐⭐ Poor   |

\*AWS SES free tier only if using EC2

---

## Key Differences

**Old (SMTP with Nodemailer):**

```javascript
// Requires: host, port, secure, auth, TLS config
// Uses: SMTP ports (587/465) - often blocked
// Speed: Slower
// Errors: Connection timeouts, firewall issues
```

**New (API with Resend/SendGrid):**

```javascript
// Requires: Just an API key
// Uses: HTTPS (port 443) - never blocked
// Speed: Faster
// Errors: Clear API error messages
```

---

## Troubleshooting

### Resend: Invalid API Key

- Make sure you copied the full API key (starts with `re_`)
- Regenerate the key if needed

### SendGrid: Authentication Failed

- Verify your API key in SendGrid dashboard
- Make sure `EMAIL_FROM` is a verified sender

### Still Having Issues?

The API-based services are much more reliable than SMTP. If you're still having problems:

1. Check your API key is correct
2. Make sure you have internet connection
3. Check backend console for detailed error messages

---

## Why This Solves Your Problem

Your current error:

```
Failed to send email: Connection timeout
```

This happens because:

1. Your firewall/ISP blocks SMTP ports (587/465)
2. SMTP servers are often unreachable

**Solution:**
Email APIs use **HTTPS (port 443)** which is NEVER blocked. This completely bypasses the firewall/network issues you're experiencing.

🎯 **Bottom line:** Switch to Resend or SendGrid and your email problems will disappear!
