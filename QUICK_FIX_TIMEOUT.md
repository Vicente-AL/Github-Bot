# Quick Fix for Connection Timeout Error

## ❌ Error

```
Failed to send email to hello@snicoll.be: Connection timeout
```

## 🚨 This Means

Your application cannot connect to the SMTP server. This is **usually a network/firewall issue**, not a code problem.

---

## ✅ Solution 1: Test Your SMTP Configuration (RECOMMENDED)

I've created a test script for you. Run this first:

```bash
cd backend
node test-smtp.js
```

This will:

- Show your current configuration
- Test if you can connect to the SMTP server
- Give you specific error messages
- Suggest fixes based on the actual problem

---

## ✅ Solution 2: Try Alternative SMTP Provider

If your current SMTP server is blocked, try using a dedicated email service:

### Option A: Use Gmail with Correct Settings

**In `backend/.env`:**

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_char_app_password
```

**Get Gmail App Password:**

1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification (if not already enabled)
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and your device
5. Copy the 16-character password (no spaces)
6. Paste it in `SMTP_PASS`

### Option B: Use SendGrid (Free tier: 100 emails/day)

1. Sign up at https://sendgrid.com (free account)
2. Create an API key
3. Update your `.env`:

```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your_sendgrid_api_key_here
```

### Option C: Use Mailgun (Free tier: 5,000 emails/month first 3 months)

1. Sign up at https://mailgun.com
2. Get SMTP credentials from dashboard
3. Update your `.env`:

```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_mailgun_smtp_user
SMTP_PASS=your_mailgun_smtp_password
```

---

## ✅ Solution 3: Check Network/Firewall

### Windows

```powershell
# Test if port is accessible
Test-NetConnection -ComputerName smtp.gmail.com -Port 587
```

### Linux/Mac

```bash
# Test if port is accessible
telnet smtp.gmail.com 587
# Or
nc -zv smtp.gmail.com 587
```

If these tests fail, your network is blocking the connection:

1. **Check Windows Firewall** - Allow outbound connections on port 587
2. **Check Antivirus** - Some antivirus software blocks SMTP
3. **Try a VPN** - Your ISP might be blocking SMTP ports
4. **Use a different network** - Try mobile hotspot or different WiFi

---

## ✅ Solution 4: Try Different Port

Some networks block port 587 but allow 465 (or vice versa).

**Try Port 465:**

```env
SMTP_PORT=465
SMTP_SECURE=true
```

**Restart backend:**

```bash
cd backend
# Press Ctrl+C to stop
npm start
```

---

## ✅ Solution 5: Corporate/University Network?

If you're on a corporate or university network:

1. **Contact IT** - They may have SMTP restrictions
2. **Use internal SMTP server** - Your organization might have one
3. **Use VPN** - Connect to external network first

---

## 🔄 After Making Changes

**Always:**

1. Save your `.env` file
2. **Restart the backend server** (Ctrl+C, then `npm start`)
3. Test with: `http://localhost:5000/api/email/test`
4. Or run: `node test-smtp.js`

---

## 🆘 Still Not Working?

### Check Backend Logs

Look at the terminal where your backend is running. You should see detailed error messages.

### Try This Order:

1. ✅ Run `node test-smtp.js` to diagnose the exact problem
2. ✅ Try Gmail with port 587 and App Password
3. ✅ Try port 465 if 587 doesn't work
4. ✅ Test from different network (mobile hotspot)
5. ✅ Try SendGrid or Mailgun as alternative

### Common Issues:

| Error Message           | Solution                                             |
| ----------------------- | ---------------------------------------------------- |
| `Connection timeout`    | Firewall/network blocking, try different port or VPN |
| `ENOTFOUND`             | Wrong SMTP host or no internet                       |
| `Authentication failed` | Wrong password, need App Password for Gmail          |
| `ETIMEDOUT`             | Same as timeout - network issue                      |
| `ECONNREFUSED`          | Wrong port number                                    |

---

## 📝 Example Working Configuration (Gmail)

This configuration works for most people:

```env
PORT=5000
GITHUB_TOKEN=ghp_yourtoken123456789

# Gmail SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=yourname@gmail.com
SMTP_PASS=abcd efgh ijkl mnop  # 16-char App Password from Google

FRONTEND_URL=http://localhost:3000
```

**Remember:**

- No quotes around values
- Gmail requires App Password (not regular password)
- Restart backend after changing `.env`

---

## 🎯 Bottom Line

**Connection timeout = Network problem, not code problem**

The most reliable fix:

1. Use Gmail with App Password
2. Use port 587 with `SMTP_SECURE=false`
3. If blocked, try SendGrid or Mailgun (they're designed for this)

**Run `node test-smtp.js` to get specific diagnostics!**
