# Quick Setup Guide: SendGrid Email Service

## ✅ What We're Using

**SendGrid** - Professional email delivery service with HTTP API

**Why SendGrid?** SMTP ports (587/465) are often blocked by firewalls. SendGrid uses HTTPS (port 443) which is never blocked.

---

## 🚀 Setup in 5 Minutes

### Step 1: Install SendGrid Package

```bash
cd backend
npm install
```

This will install `@sendgrid/mail`.

### Step 2: Sign Up for SendGrid (Free)

1. Go to **https://sendgrid.com**
2. Click "Start for Free" or "Sign Up"
3. Create your free account
4. Verify your email address
5. Complete the signup process

**Free Tier:** 100 emails per day (forever free)

### Step 3: Create API Key

1. After logging in, go to **Settings** → **API Keys**
2. Click **"Create API Key"**
3. Choose "Restricted Access" or "Full Access"
4. Name it "GitHub Bot"
5. If using Restricted Access, enable **"Mail Send"** permission
6. Click **"Create & View"**
7. **Copy the API key** (starts with `SG.`) - you won't see it again!

### Step 4: Verify Sender Email

**Important:** SendGrid requires you to verify your sender email address.

**Option A: Single Sender Verification (Quick - for testing)**

1. In SendGrid dashboard, go to **Settings** → **Sender Authentication**
2. Click **"Verify a Single Sender"**
3. Fill in your details:
   - From Name: GitHub Bot
   - From Email: your-actual-email@gmail.com (or any email you own)
   - Reply To: same as above
4. Click **"Create"**
5. Check your email and click the verification link
6. Wait for verification (usually instant)

**Option B: Domain Authentication (Better - for production)**

1. Go to **Settings** → **Sender Authentication**
2. Click **"Authenticate Your Domain"**
3. Enter your domain
4. Add the DNS records to your domain
5. Wait for verification

### Step 5: Update Your `.env` File

Create or update `backend/.env`:

```env
PORT=5000
GITHUB_TOKEN=your_github_token_here

# SendGrid Configuration
SENDGRID_API_KEY=SG.your_actual_api_key_here
EMAIL_FROM=your-verified-email@gmail.com

FRONTEND_URL=http://localhost:3000
```

**Important:**

- Replace `SG.your_actual_api_key_here` with your actual SendGrid API key
- Replace `your-verified-email@gmail.com` with the email you verified in Step 4
- The `EMAIL_FROM` MUST be verified in SendGrid or emails won't send

### Step 6: Restart Your Backend

```bash
cd backend
# Press Ctrl+C to stop the server
npm start
```

### Step 7: Test It

**Option A: Use the test endpoint**

```bash
curl http://localhost:5000/api/email/test
```

**Option B: Send a test email from frontend**

1. Start your frontend (`cd frontend && npm start`)
2. Search for a GitHub user
3. Compose and send an email

---

## ✅ Benefits Over SMTP

| Feature               | SMTP (nodemailer) | SendGrid API      |
| --------------------- | ----------------- | ----------------- |
| **Connection Issues** | ❌ Often blocked  | ✅ Never blocked  |
| **Setup Complexity**  | ❌ Complex        | ⭐ Simple         |
| **Port Used**         | 587/465 (blocked) | 443 (HTTPS)       |
| **Free Tier**         | Varies            | 100 emails/day    |
| **Speed**             | Slower            | Fast              |
| **Reliability**       | Poor              | Excellent         |
| **Email Tracking**    | ❌ No             | ✅ Yes            |
| **Analytics**         | ❌ No             | ✅ Yes (detailed) |

---

## 🔧 Troubleshooting

### Error: "Cannot find module '@sendgrid/mail'"

Run: `npm install` in the backend folder

### Error: "SENDGRID_API_KEY is not set"

Make sure you:

1. Created a `.env` file in the `backend` folder
2. Added your actual SendGrid API key (starts with `SG.`)
3. Restarted the backend server

### Error: "The from email does not match a verified Sender Identity"

This is the most common error! You need to verify your sender email:

1. Go to SendGrid dashboard → Settings → Sender Authentication
2. Verify a Single Sender (use your real email)
3. Check your email and click the verification link
4. Update `EMAIL_FROM` in `.env` to match the verified email
5. Restart backend

### Error: "403 Forbidden"

Your API key doesn't have the right permissions:

1. Go to SendGrid → Settings → API Keys
2. Create a new API key with "Mail Send" permission
3. Update your `.env` file
4. Restart backend

### Error: "401 Unauthorized"

Your API key is invalid:

1. Check if you copied the full API key (starts with `SG.`)
2. Make sure there are no extra spaces
3. Create a new API key if needed

### Emails Not Being Received

- Check spam folder
- Verify your sender email is verified in SendGrid
- Check SendGrid dashboard → Activity Feed to see email status
- Some GitHub users don't have public email addresses

---

## 📊 Free Tier Limits

**SendGrid Free Plan:**

- ✅ 100 emails per day (forever)
- ✅ Email validation
- ✅ Email analytics
- ✅ Delivery optimization
- ✅ All features included
- ✅ No credit card required

Perfect for testing and small projects!

---

## 📈 SendGrid Dashboard Features

After sending emails, check your SendGrid dashboard for:

- **Activity Feed:** See all sent emails
- **Statistics:** Opens, clicks, bounces
- **Email Validation:** Check if emails are valid
- **Suppressions:** See bounced/blocked emails

---

## 🔄 Alternative Options

If you want to use a different service:

**Other options available:**

1. **Resend** - 3,000 emails/month free (see `emailService-resend.js`)
2. **Mailgun** - 5,000 emails/month for 3 months
3. **AWS SES** - Very cheap but complex setup

---

## 💡 Summary

**What you need to do:**

1. ✅ Run `npm install`
2. ✅ Sign up at https://sendgrid.com (free)
3. ✅ Create API key
4. ✅ **Verify your sender email** (important!)
5. ✅ Update `backend/.env` with API key and verified email
6. ✅ Restart backend: `npm start`

**Time required:** ~5 minutes

**Result:** No more connection timeout errors! 🎉

---

## 📝 Example Working Configuration

```env
PORT=5000
GITHUB_TOKEN=ghp_your_github_token_123456789

# SendGrid
SENDGRID_API_KEY=SG.abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
EMAIL_FROM=yourname@gmail.com

FRONTEND_URL=http://localhost:3000
```

**Remember:**

- No quotes around values
- `EMAIL_FROM` must be verified in SendGrid
- Restart backend after changing `.env`

---

## 🔙 Need Help?

- SendGrid documentation: https://docs.sendgrid.com
- Support: https://support.sendgrid.com
- Check backend console for detailed error messages
