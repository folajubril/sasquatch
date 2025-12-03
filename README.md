# Jubril Oshisanwo Portfolio

## Deploy to Vercel

1. **Deploy**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Add Environment Variables in Vercel Dashboard**
   - `EMAIL_USER`: your-gmail@gmail.com
   - `EMAIL_PASS`: your-gmail-app-password

3. **Gmail App Password Setup**
   - Enable 2FA on Gmail
   - Generate App Password for "Mail"
   - Use this as EMAIL_PASS

## Contact Form

Uses Vercel serverless function at `/api/send-email.js` to send emails to folajubril@gmail.com.

## Local Development

For local testing, use Live Server extension in VS Code to serve the HTML files.# sasquatch
