# Fix SMTP Connection Errors

## Your Current Error

```
✗ SMTP connection failed: connect ECONNREFUSED 45.47.143.45:587
```

**What this means:** The server actively refused your connection on port 587.

---

## 🔧 Quick Fixes (Try in Order)

### Fix 1: Try Port 465 Instead ⭐ (Most Common Solution)

Update your `backend/.env`:

```env
SMTP_PORT=465
SMTP_SECURE=true
```

**Restart backend:**

```bash
npm start
```

### Fix 2: Run Automatic Troubleshooter

I created a tool that tests all configurations automatically:

```bash
cd backend
npm run test-connection
```

This will:

- Test port 587 and 465
- Try different security settings
- Tell you which configuration works
- Give specific recommendations

### Fix 3: Check Your SMTP Credentials

**For Gmail (most common):**

❌ **Don't use your regular Gmail password!**

✅ **Use App Password:**

1. Go to https://myaccount.google.com/security
2. Enable **2-Step Verification** (required)
3. Go to https://myaccount.google.com/apppasswords
4. Create app password for "Mail"
5. Copy the 16-character password
6. Update `.env`:
   ```env
   SMTP_PASS=your_16_char_app_password_here
   ```

### Fix 4: Verify Your SMTP Host

The IP `45.47.143.45` doesn't look like Gmail's server.

**Check your `.env` has:**

```env
SMTP_HOST=smtp.gmail.com
```

**NOT:**

```env
SMTP_HOST=45.47.143.45  # Wrong!
```

---

## 📋 Complete Working Configuration

### For Gmail:

Create `backend/.env`:

```env
PORT=5000
GITHUB_TOKEN=your_github_token_here

# Gmail SMTP - Try this first
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password_here

FRONTEND_URL=http://localhost:3000
```

**Then:**

```bash
cd backend
npm start
```

---

## 🔍 Test Different Configurations

### Configuration 1: Gmail Port 465 (SSL)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Configuration 2: Gmail Port 587 (TLS)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Configuration 3: Outlook

```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@outlook.com
SMTP_PASS=your_password
```

---

## ⚠️ Common Mistakes

### 1. Wrong Password

❌ Using regular Gmail password  
✅ Use App Password (16 characters)

### 2. Wrong Host

❌ `SMTP_HOST=gmail.com` or IP address  
✅ `SMTP_HOST=smtp.gmail.com`

### 3. Port/Secure Mismatch

❌ Port 465 with `SMTP_SECURE=false`  
✅ Port 465 with `SMTP_SECURE=true`

❌ Port 587 with `SMTP_SECURE=true`  
✅ Port 587 with `SMTP_SECURE=false`

### 4. Missing .env File

❌ No `.env` file in backend folder  
✅ Create `backend/.env` (not `.env.example`)

---

## 🧪 Test Your Configuration

### Manual Test:

```bash
cd backend
npm run test-connection
```

### Or Test with PowerShell:

```powershell
# Test if Gmail is reachable on port 465
Test-NetConnection -ComputerName smtp.gmail.com -Port 465

# Test if Gmail is reachable on port 587
Test-NetConnection -ComputerName smtp.gmail.com -Port 587
```

If both fail, your network is blocking SMTP.

---

## 🚫 If Nothing Works

Your network might be blocking ALL SMTP ports.

**Solution: Use API Services Instead**

These use HTTPS (never blocked):

1. **SendGrid** - 100 emails/day free
2. **Postmark** - Best quality
3. **Resend** - 3,000 emails/month free

See `EMAIL_SERVICE_OPTIONS.md` for setup.

**Quick Switch to SendGrid:**

```bash
cd backend/services
copy emailService-sendgrid.js emailService.js
npm install @sendgrid/mail
# Update .env with SendGrid API key
npm start
```

---

## 📞 Step-by-Step Debugging

**1. Verify .env file exists:**

```bash
cd backend
dir .env    # Windows
ls -la .env # Linux/Mac
```

**2. Check .env contents:**

```bash
type .env   # Windows
cat .env    # Linux/Mac
```

**3. Verify SMTP_HOST is correct:**
Should be `smtp.gmail.com` not an IP address

**4. Run troubleshooter:**

```bash
npm run test-connection
```

**5. Read the output** - it tells you exactly what to fix!

---

## ✅ Success Checklist

Before testing, verify:

- [ ] `.env` file exists in `backend` folder
- [ ] `SMTP_HOST=smtp.gmail.com` (for Gmail)
- [ ] `SMTP_USER` is your full email address
- [ ] `SMTP_PASS` is App Password (16 chars, no spaces)
- [ ] Port and SMTP_SECURE match (465→true, 587→false)
- [ ] Backend was restarted after changing `.env`
- [ ] Tested with: `npm run test-connection`

---

## 🎯 Most Likely Solution

Based on your error, **try port 465:**

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password_here
```

**Restart backend and test again!**

---

## Need More Help?

Run the troubleshooter - it will tell you exactly what's wrong:

```bash
cd backend
npm run test-connection
```
