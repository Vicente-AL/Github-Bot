# Using Nodemailer (SMTP) for Email

## ✅ Setup Complete

Your `emailService.js` now uses **nodemailer** with SMTP.

---

## 🚀 Quick Setup

### Step 1: Install Nodemailer

```bash
cd backend
npm install
```

### Step 2: Configure SMTP Settings

Create or update `backend/.env`:

#### Option A: Gmail (Recommended for Testing)

```env
PORT=5000
GITHUB_TOKEN=your_github_token

# Gmail SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_char_app_password

FRONTEND_URL=http://localhost:3000
```

**Getting Gmail App Password:**

1. Go to https://myaccount.google.com/security
2. Enable **2-Step Verification** (required)
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and your device
5. Copy the 16-character password (no spaces)
6. Paste in `SMTP_PASS`

#### Option B: Outlook/Hotmail

```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@outlook.com
SMTP_PASS=your_password
```

#### Option C: Yahoo Mail

```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@yahoo.com
SMTP_PASS=your_app_password
```

### Step 3: Restart Backend

```bash
cd backend
npm start
```

### Step 4: Test Connection

Visit: `http://localhost:5000/api/email/test`

You should see: `✓ SMTP connection successful!`

---

## ⚠️ Potential Issues & Solutions

### Issue 1: Connection Timeout

**Error:** `Connection timeout` or `ETIMEDOUT`

**Causes:**

- Firewall blocking SMTP ports (587 or 465)
- ISP blocking SMTP connections
- Corporate network restrictions

**Solutions:**

**Try Port 465 (SSL/TLS):**

```env
SMTP_PORT=465
SMTP_SECURE=true
```

**Try Different Network:**

- Use mobile hotspot
- Try from home network (not corporate)
- Use VPN

**Check Firewall:**

```powershell
# Windows - Test if port is accessible
Test-NetConnection -ComputerName smtp.gmail.com -Port 587
```

### Issue 2: Authentication Failed

**Error:** `Invalid login` or `Authentication failed`

**Solutions:**

**For Gmail:**

- Enable 2-Step Verification
- Use App Password (not your regular password)
- Check if "Less secure app access" needs to be enabled

**For Other Providers:**

- Verify username and password are correct
- Check if 2FA requires special setup

### Issue 3: Self-Signed Certificate Error

**Error:** `self signed certificate in certificate chain`

**Solution:** Add to `.env`:

```env
SMTP_REJECT_UNAUTHORIZED=false
```

⚠️ Only use this for testing, not production!

### Issue 4: Wrong Port

**Different Ports:**

- **Port 587** (STARTTLS): Use `SMTP_SECURE=false`
- **Port 465** (SSL/TLS): Use `SMTP_SECURE=true`
- **Port 25** (Plain): Usually blocked by ISPs

---

## 🔧 Advanced Configuration

### Using SSL/TLS (Port 465)

```env
SMTP_PORT=465
SMTP_SECURE=true
```

### Using Custom SMTP Server

```env
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=admin@yourdomain.com
SMTP_PASS=your_password
```

### Debug Mode

To see detailed SMTP logs, modify `backend/services/emailService.js`:

```javascript
this.transporter = nodemailer.createTransport({
  // ... other settings
  logger: true, // Change from false to true
  debug: true, // Change from false to true
});
```

---

## 📊 SMTP Providers Comparison

| Provider    | Port    | Secure | Daily Limit | Notes                                   |
| ----------- | ------- | ------ | ----------- | --------------------------------------- |
| **Gmail**   | 587     | false  | 500         | Best for testing, requires App Password |
| **Gmail**   | 465     | true   | 500         | Alternative port                        |
| **Outlook** | 587     | false  | 300         | Use regular password                    |
| **Yahoo**   | 587     | false  | 500         | Requires App Password                   |
| **Custom**  | 587/465 | varies | varies      | Check with your provider                |

---

## 🧪 Test Your Setup

### Method 1: Use Test Endpoint

```bash
curl http://localhost:5000/api/email/test
```

### Method 2: Send Test Email from Frontend

1. Start frontend: `cd frontend && npm start`
2. Search for a GitHub user with public email
3. Try sending an email

### Method 3: Test with Script

Create `backend/test-email.js`:

```javascript
require("dotenv").config();
const emailService = require("./services/emailService");

async function test() {
  try {
    console.log("Testing SMTP...");
    await emailService.testConnection();

    console.log("\nSending test email...");
    await emailService.sendEmail(
      "test@example.com", // Change to your email
      "Test Email",
      "This is a test email from GitHub Bot!"
    );

    console.log("\n✓ Success!");
  } catch (error) {
    console.error("\n✗ Error:", error.message);
  }
}

test();
```

Run: `node backend/test-email.js`

---

## 🔍 Troubleshooting Checklist

- [ ] SMTP credentials are correct in `.env`
- [ ] For Gmail: Using App Password (not regular password)
- [ ] Port matches SMTP_SECURE setting (587→false, 465→true)
- [ ] Firewall allows outbound connections on SMTP port
- [ ] Not behind corporate network that blocks SMTP
- [ ] Backend server restarted after changing `.env`

---

## 📝 Common Error Messages

| Error                     | Meaning               | Solution                                  |
| ------------------------- | --------------------- | ----------------------------------------- |
| `ETIMEDOUT`               | Connection timeout    | Port blocked, try VPN or port 465         |
| `ECONNREFUSED`            | Connection refused    | Wrong host or port                        |
| `Invalid login`           | Bad credentials       | Check username/password, use App Password |
| `ENOTFOUND`               | Host not found        | Check SMTP_HOST spelling                  |
| `self signed certificate` | SSL certificate issue | Add SMTP_REJECT_UNAUTHORIZED=false        |

---

## 💡 Tips for Success

**Best Practices:**

1. ✅ Use Gmail with App Password for testing
2. ✅ Try port 587 first, then 465 if it fails
3. ✅ Test from different networks if blocked
4. ✅ Check spam folder for test emails
5. ✅ Keep SMTP credentials secure (never commit `.env`)

**If SMTP keeps failing:**

- Your network likely blocks SMTP ports
- Consider using API-based services (SendGrid, Postmark, Resend)
- They use HTTPS (port 443) which is never blocked
- See `EMAIL_SERVICE_OPTIONS.md` for alternatives

---

## 🆘 Still Having Issues?

1. **Run the test script** to see detailed errors
2. **Check backend console** for full error messages
3. **Try from different network** (mobile hotspot)
4. **Test port connectivity:**
   ```powershell
   Test-NetConnection -ComputerName smtp.gmail.com -Port 587
   ```
5. **Consider alternatives** if SMTP is consistently blocked

---

## ✅ Success Indicators

You'll know it's working when:

- ✓ `http://localhost:5000/api/email/test` shows success
- ✓ No timeout or connection errors
- ✓ Test emails arrive (check spam folder too)
- ✓ Backend logs show "Email sent successfully"

---

## 🔄 Need to Switch Services?

If SMTP continues to fail, you can easily switch to API-based services:

See: `EMAIL_SERVICE_OPTIONS.md` for SendGrid, Postmark, or Resend

API services use HTTPS (never blocked) and are more reliable for applications.
