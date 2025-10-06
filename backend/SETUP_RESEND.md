# Quick Setup Guide: Resend Email Service

## ✅ What Changed

Replaced **nodemailer (SMTP)** with **Resend (HTTP API)**

**Why?** SMTP ports (587/465) are often blocked by firewalls, causing connection timeouts. Resend uses HTTPS (port 443) which is never blocked.

---

## 🚀 Setup in 5 Minutes

### Step 1: Install the Resend Package

```bash
cd backend
npm install resend
```

This will install the Resend package and remove nodemailer.

### Step 2: Sign Up for Resend (Free)

1. Go to **https://resend.com**
2. Click "Get Started" or "Sign Up"
3. Create your free account (no credit card required)
4. Verify your email address

### Step 3: Get Your API Key

1. After logging in, you'll see the Resend dashboard
2. Click on "API Keys" in the sidebar
3. Click "Create API Key"
4. Give it a name (e.g., "GitHub Bot")
5. Copy the API key (starts with `re_`)

### Step 4: Update Your `.env` File

Open `backend/.env` and replace the old SMTP settings with:

```env
PORT=5000
GITHUB_TOKEN=your_github_token_here

# Resend Configuration
RESEND_API_KEY=re_your_actual_api_key_here
EMAIL_FROM=onboarding@resend.dev

FRONTEND_URL=http://localhost:3000
```

**Important Notes:**

- Replace `re_your_actual_api_key_here` with your actual Resend API key
- You can use `onboarding@resend.dev` for testing
- For production, verify your own domain in Resend (optional)

### Step 5: Restart Your Backend

```bash
# Stop the server (press Ctrl+C)
# Then start it again:
npm start
```

### Step 6: Test It

**Option A: Use the test endpoint**
Open your browser or use curl:

```bash
curl http://localhost:5000/api/email/test
```

**Option B: Send a test email from the frontend**

1. Start your frontend (`cd frontend && npm start`)
2. Search for a GitHub user
3. Compose and send an email

---

## 📧 Using Your Own Domain (Optional)

If you want to send emails from your own domain (e.g., `you@yourdomain.com`):

1. In Resend dashboard, go to "Domains"
2. Click "Add Domain"
3. Enter your domain name
4. Add the DNS records shown to your domain's DNS settings
5. Wait for verification (usually a few minutes)
6. Update `EMAIL_FROM` in `.env`:
   ```env
   EMAIL_FROM=noreply@yourdomain.com
   ```

---

## ✅ Benefits Over SMTP

| Feature               | SMTP (nodemailer) | Resend API         |
| --------------------- | ----------------- | ------------------ |
| **Connection Issues** | ❌ Often blocked  | ✅ Never blocked   |
| **Setup Complexity**  | ❌ Complex        | ✅ Simple          |
| **Port Used**         | 587/465 (blocked) | 443 (HTTPS)        |
| **Free Tier**         | Varies            | 3,000 emails/month |
| **Speed**             | Slower            | Faster             |
| **Reliability**       | Poor              | Excellent          |

---

## 🔧 Troubleshooting

### Error: "RESEND_API_KEY is not set"

- Make sure you created a `.env` file in the `backend` folder
- Check that the API key is correct (starts with `re_`)
- Restart the backend server after changing `.env`

### Error: "Invalid API key"

- Go to Resend dashboard and regenerate your API key
- Make sure you copied the entire key
- Check for extra spaces in your `.env` file

### Error: "From email not verified"

- Use `onboarding@resend.dev` for testing (always works)
- Or verify your own domain in Resend dashboard

### Email Not Received

- Check spam folder
- Verify the recipient's email address is correct
- Check backend console for error messages
- Some GitHub users don't have public email addresses

---

## 📊 Free Tier Limits

**Resend Free Plan:**

- ✅ 3,000 emails per month
- ✅ 100 emails per day
- ✅ All features included
- ✅ No credit card required

This is perfect for most use cases!

---

## 🔄 Need to Go Back to SMTP?

If you want to switch back to nodemailer (not recommended):

1. Install nodemailer:

   ```bash
   npm install nodemailer
   ```

2. Restore the backup:

   ```bash
   cd backend/services
   copy emailService-smtp-backup.js emailService.js
   ```

3. Update your `.env` with SMTP settings

But seriously, **Resend is much better** for this use case! 😄

---

## 💡 Summary

**What you need to do:**

1. ✅ Run `npm install resend`
2. ✅ Sign up at https://resend.com
3. ✅ Get your API key
4. ✅ Update `backend/.env` with the API key
5. ✅ Restart backend
6. ✅ Test it!

**Time required:** ~5 minutes

**Result:** No more connection timeout errors! 🎉
