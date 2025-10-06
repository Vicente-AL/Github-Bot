# GitHub Email Bot

A fullstack application that allows you to scan developer emails from GitHub and send them messages via SMTP.

## Features

- 🔍 **Search GitHub Users**: Find developers by username, search query, or repository contributors
- 📧 **Email Integration**: Send emails using SMTP (Gmail, Outlook, etc.)
- 🎨 **Modern UI**: Beautiful, responsive React interface
- 📊 **Bulk Sending**: Send emails to multiple developers at once
- ✅ **Results Tracking**: See which emails were sent successfully and which failed

## Tech Stack

### Backend

- Node.js
- Express
- GitHub API integration
- Nodemailer for SMTP
- Axios for HTTP requests

### Frontend

- React 18
- React Icons
- Modern CSS with gradients and animations
- Responsive design

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- GitHub Personal Access Token (for better API rate limits)
- SMTP credentials (Gmail, Outlook, or other email service)

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd githubBot
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
GITHUB_TOKEN=your_github_personal_access_token_here

# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password_here

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Configuration

### GitHub Token

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate a new token with `read:user` and `public_repo` permissions
3. Copy the token to your backend `.env` file

### SMTP Email Configuration (Nodemailer)

**We use nodemailer with SMTP** for email sending.

**For Gmail (Recommended):**

1. Enable 2-Step Verification: https://myaccount.google.com/security
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Add to your `.env` file:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_16_char_app_password
   ```

**See `USING_NODEMAILER.md` for detailed setup and troubleshooting.**

## Running the Application

### Start Backend

```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Find Developers**:

   - Search by username to add a single user
   - Use search query to find multiple users
   - Get all contributors from a GitHub repository

2. **Review Recipients**:

   - See which developers have public email addresses
   - Remove unwanted recipients
   - Check the count of valid email addresses

3. **Compose Email**:

   - Write your subject line
   - Compose your message
   - Send to all selected recipients

4. **View Results**:
   - See which emails were sent successfully
   - Check which were skipped (no email available)
   - Review any errors that occurred

## API Endpoints

### GitHub Routes

- `GET /api/github/user/:username` - Get user info by username
- `GET /api/github/repo/:owner/:repo/contributors` - Get repository contributors
- `GET /api/github/search/users?q=query` - Search users

### Email Routes

- `POST /api/email/send` - Send email(s)
- `GET /api/email/test` - Test SMTP connection

## Project Structure

```
githubBot/
├── backend/
│   ├── routes/
│   │   ├── github.js
│   │   └── email.js
│   ├── services/
│   │   ├── githubService.js
│   │   └── emailService.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── SearchSection.js
│   │   │   ├── RecipientsList.js
│   │   │   ├── EmailComposer.js
│   │   │   └── ResultsModal.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env
└── README.md
```

## Important Notes

- **GitHub API Rate Limits**: Without authentication, GitHub allows 60 requests per hour. With a token, this increases to 5,000 requests per hour.
- **Email Availability**: Many GitHub users don't have public email addresses. The bot will skip these users automatically.
- **SMTP Limits**: Be aware of your email provider's sending limits to avoid being blocked.
- **Spam Prevention**: Always ensure you have permission to contact developers and provide clear opt-out instructions.

## Troubleshooting

### SMTP Connection Errors

If you're getting errors like `connect ETIMEDOUT` or `SMTP connection failed`, see the **[SMTP_TROUBLESHOOTING.md](SMTP_TROUBLESHOOTING.md)** file for detailed solutions.

**Quick fix for most cases:**

1. Open `backend/.env`
2. For Gmail, use:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password_here
   ```
3. Restart the backend server

### SMTP Connection Failed

- Verify your SMTP credentials
- Check if 2FA is enabled and you're using an app password
- Ensure your firewall isn't blocking the SMTP port
- **Make sure port and SMTP_SECURE settings match** (587→false, 465→true)

### GitHub API Errors

- Check if your GitHub token is valid
- Verify the token has the required permissions
- Check if you've hit the API rate limit

### CORS Errors

- Ensure the backend `FRONTEND_URL` matches your frontend URL
- Check that both servers are running

## License

MIT

## Author

Vicente - Senior Fullstack Developer
