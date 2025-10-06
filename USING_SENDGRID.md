# Using SendGrid for Email

## ✅ Migration Complete: nodemailer → SendGrid

Your `emailService.js` now uses **SendGrid** instead of **nodemailer**.

**Why SendGrid?**

- ✅ Uses HTTPS (never blocked by firewalls)
- ✅ 100 free emails per day
- ✅ Excellent deliverability
- ✅ Email analytics included
- ✅ No SMTP configuration needed

---

## 🚀 Quick Start (5 Minutes)

### 1. Install Package

```bash
cd backend
npm install
```

### 2. Sign Up & Get API Key

1. **Sign up:** https://sendgrid.com (free account)
2. **Get API key:** Settings → API Keys → Create API Key
3. **Copy the key** (starts with `SG.`)

### 3. Verify Your Sender Email (Important!)

1. Go to: Settings → Sender Authentication → Verify a Single Sender
2. Enter your email address (use your real email like Gmail)
3. Check your email and click verification link
4. This email will be your "from" address

### 4. Update `.env` File

Create `backend/.env`:

```env
PORT=5000
GITHUB_TOKEN=your_github_token

# SendGrid
SENDGRID_API_KEY=SG.paste_your_api_key_here
EMAIL_FROM=your-verified-email@gmail.com

FRONTEND_URL=http://localhost:3000
```

**Critical:** `EMAIL_FROM` must match the email you verified in Step 3!

### 5. Restart Backend

```bash
cd backend
npm start
```

### 6. Test

Visit: `http://localhost:5000/api/email/test`

---

## ⚠️ Common Issues

### "The from email does not match a verified Sender Identity"

**Solution:**

1. Verify your email in SendGrid (Settings → Sender Authentication)
2. Update `EMAIL_FROM` in `.env` to match exactly
3. Restart backend

### "403 Forbidden" or "401 Unauthorized"

**Solution:**

1. Recreate API key with "Mail Send" permission
2. Copy the full API key (including `SG.` prefix)
3. Update `.env` and restart

---

## 📊 What You Get

**Free Tier:**

- 100 emails/day (forever free)
- Email analytics dashboard
- Delivery reports
- Bounce handling
- Email validation

---

## 🎯 Summary

**3 critical steps:**

1. ✅ Get SendGrid API key
2. ✅ Verify your sender email (most important!)
3. ✅ Update `.env` with both values

**See `backend/SETUP_SENDGRID.md` for detailed instructions.**

---

## 🔄 Files Changed

- `backend/services/emailService.js` → Uses `@sendgrid/mail`
- `backend/package.json` → Added `@sendgrid/mail`
- `backend/config.env.example` → SendGrid settings

---

**Result:** No more SMTP connection timeouts! 🎉
