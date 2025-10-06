# SMTP Troubleshooting Guide

## Common Error: `connect ETIMEDOUT`

If you're seeing errors like `Failed to send email: connect ETIMEDOUT 45.47.143.45:465`, this means the application cannot connect to your SMTP server.

## Quick Fixes

### 1. Check Your Port Configuration

**Port 465** (SSL/TLS):

```env
SMTP_PORT=465
SMTP_SECURE=true
```

**Port 587** (STARTTLS) - **RECOMMENDED**:

```env
SMTP_PORT=587
SMTP_SECURE=false
```

**Port 25** (Plain/STARTTLS):

```env
SMTP_PORT=25
SMTP_SECURE=false
```

⚠️ **Important**: Make sure `SMTP_SECURE` matches your port!

### 2. Gmail Configuration

For Gmail, use port 587 (most reliable):

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password_here
```

**Getting Gmail App Password:**

1. Go to Google Account → Security
2. Enable 2-Step Verification
3. Go to App Passwords
4. Select "Mail" and your device
5. Copy the 16-character password
6. Use this password in `SMTP_PASS`

### 3. Outlook/Hotmail Configuration

```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@outlook.com
SMTP_PASS=your_password
```

### 4. Test Your Configuration

You can test the SMTP connection using the test endpoint:

**Using curl:**

```bash
curl http://localhost:5000/api/email/test
```

**Using browser:**
Navigate to: `http://localhost:5000/api/email/test`

## Common Issues

### Issue 1: Firewall Blocking Connection

- **Solution**: Check if your firewall is blocking outbound connections on ports 587 or 465
- Try connecting from a different network
- Check with your IT department if on corporate network

### Issue 2: Wrong Credentials

- **Solution**:
  - Verify your email and password are correct
  - For Gmail, ensure you're using an App Password, not your regular password
  - Check if 2FA is required

### Issue 3: ISP Blocking SMTP Ports

- **Solution**: Some ISPs block port 25 and sometimes 587
  - Try port 465 with `SMTP_SECURE=true`
  - Contact your ISP
  - Use a VPN

### Issue 4: Self-Signed Certificate Error

- **Solution**: Add this to your `.env`:

```env
SMTP_REJECT_UNAUTHORIZED=false
```

⚠️ Only use this for testing, not production!

### Issue 5: Behind Corporate Proxy

- **Solution**: You may need to configure proxy settings or use your company's SMTP server

## Debugging Steps

1. **Verify Environment Variables:**

   ```bash
   cd backend
   # On Windows PowerShell:
   Get-Content .env

   # On Linux/Mac:
   cat .env
   ```

2. **Check if Server is Running:**

   ```bash
   curl http://localhost:5000/api/health
   ```

3. **Test SMTP Connection:**

   ```bash
   curl http://localhost:5000/api/email/test
   ```

4. **Check Backend Logs:**
   Look at the terminal where your backend is running for detailed error messages.

5. **Try Alternative Configuration:**
   If port 587 doesn't work, try port 465:
   ```env
   SMTP_PORT=465
   SMTP_SECURE=true
   ```

## Email Provider Settings

### Gmail

- Host: `smtp.gmail.com`
- Port: `587` (TLS) or `465` (SSL)
- Requires App Password if 2FA enabled

### Outlook/Office365

- Host: `smtp.office365.com`
- Port: `587`
- Use your regular password

### Yahoo

- Host: `smtp.mail.yahoo.com`
- Port: `587`
- Requires App Password

### SendGrid

- Host: `smtp.sendgrid.net`
- Port: `587`
- User: `apikey`
- Pass: Your SendGrid API Key

### Mailgun

- Host: `smtp.mailgun.org`
- Port: `587`
- Use SMTP credentials from Mailgun dashboard

## Still Having Issues?

1. **Check the backend console** for detailed error messages
2. **Verify your `.env` file exists** in the `backend` folder
3. **Restart the backend server** after changing `.env`:

   ```bash
   # Stop the server (Ctrl+C)
   # Start it again
   npm start
   ```

4. **Try sending a test email** using command line:

   ```bash
   # Windows PowerShell
   Test-NetConnection -ComputerName smtp.gmail.com -Port 587

   # Linux/Mac
   telnet smtp.gmail.com 587
   ```

## Your Current Error

Based on the error `connect ETIMEDOUT 45.47.143.45:465`, you're using:

- **Port 465** (SSL/TLS)

**Recommended Fix:**

1. Open `backend/.env` file
2. Change to:
   ```env
   SMTP_PORT=587
   SMTP_SECURE=false
   ```
3. Restart your backend server
4. Try sending the email again

If you must use port 465, ensure:

```env
SMTP_PORT=465
SMTP_SECURE=true
```
