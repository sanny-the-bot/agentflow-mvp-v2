# AgentFlow MVP - Deployment Guide

This guide walks you through deploying AgentFlow MVP to Vercel and setting up payments via Stripe.

## 🚀 Quick Deploy (Vercel)

### Option 1: Vercel Dashboard (Recommended)

1. **Prepare Your Code**
   ```bash
   cd /home/sanny/.openclaw/workspace/projects/agentflow-mvp
   git init
   git add .
   git commit -m "Initial commit: AgentFlow MVP"
   ```

2. **Push to GitHub**
   ```bash
   # Create a new repo on GitHub first
   git remote add origin https://github.com/your-username/agentflow-mvp.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Configure framework: **Next.js**
   - Root directory: `.` (leave as default)
   - Click **Deploy**

4. **Add Environment Variables**
   After deployment, go to your project Settings → Environment Variables:

   ```
   OPENAI_API_KEY=sk-your-openai-key
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   EMAIL_FROM=noreply@yourdomain.com
   NODE_ENV=production
   ```

5. **Redeploy**
   - Go to Deployments → Click the 3 dots on latest deployment → Redeploy

### Option 2: Vercel CLI

```bash
cd /home/sanny/.openclaw/workspace/projects/agentflow-mvp

# Login to Vercel (requires GitHub account)
vercel login

# Deploy to production
vercel --prod
```

You'll be prompted to:
1. Link to an existing Vercel project or create a new one
2. Set the project name
3. Add environment variables when prompted

## 💳 Stripe Payment Setup

### Step 1: Create a Stripe Account

1. Go to [stripe.com](https://stripe.com) and sign up
2. Complete the verification process
3. Switch to **Test Mode** for development (or **Live Mode** for production)

### Step 2: Create a Product

1. Go to **Products** → **Add product**
2. Fill in the details:
   - **Name**: AgentFlow Subscription
   - **Description**: Email-to-task automation for freelancers
   - **Price**: $29
   - **Billing**: Monthly recurring

3. Click **Create product**

### Step 3: Create a Payment Link

1. In Stripe, go to **Payment links** → **Create payment link**
2. Select the product you just created
3. Customize the settings:
   - After payment: Redirect to your success page
   - Allow promo codes: Yes (optional)

4. Click **Create payment link**
5. Copy the payment link (e.g., `https://buy.stripe.com/abc123xyz`)

### Step 4: Update Your Code

Replace the test payment link in your code:

**In `web/app/page.tsx`** (line ~183):
```tsx
// Replace this:
href="https://buy.stripe.com/test_5kA7wU5Qz2vR9aQ144"

// With your actual link:
href="https://buy.stripe.com/your-actual-payment-link"
```

**In `web/app/page.tsx`** (line ~291):
```tsx
// Replace this:
href="https://buy.stripe.com/test_5kA7wU5Qz2vR9aQ144"

// With your actual link:
href="https://buy.stripe.com/your-actual-payment-link"
```

### Step 5: Test the Payment Flow

1. In **Test Mode**, Stripe provides test card numbers:
   - **Success**: `4242 4242 4242 4242` (any future expiry, any CVC)
   - **Failure**: `4000 0000 0000 0002`

2. Use test email addresses: `test@example.com`

3. Complete a test purchase

4. Switch to **Live Mode** when ready for real payments

## 📧 Email Setup (SMTP)

### Option 1: Gmail (Free)

1. Create a Google App Password:
   - Go to [myaccount.google.com/security](https://myaccount.google.com/security)
   - Enable 2-Step Verification if not already enabled
   - Go to **App passwords** → **Select app**: Mail → **Select device**: Other
   - Enter "AgentFlow" and generate password

2. Update your environment variables:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-char-app-password
   EMAIL_FROM=noreply@yourdomain.com
   ```

### Option 2: SendGrid (Recommended for Production)

1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Get your API key from Settings → API Keys
3. Create a sender identity
4. Update your environment variables:
   ```
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASS=SG.your-api-key
   EMAIL_FROM=noreply@yourdomain.com
   ```

### Option 3: Resend (Alternative)

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Update your environment variables:
   ```
   SMTP_HOST=smtp.resend.com
   SMTP_PORT=587
   SMTP_USER=resend
   SMTP_PASS=your-api-key
   EMAIL_FROM=noreply@yourdomain.com
   ```

## 🧪 Testing Your Deployment

### 1. Test Notion Integration

```bash
curl -X POST https://your-domain.vercel.app/api/config \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "notion",
    "apiKey": "secret_...",
    "databaseId": "..."
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Notion configuration validated"
}
```

### 2. Test Email Processing

```bash
curl -X POST https://your-domain.vercel.app/api/email \
  -H "Content-Type: application/json" \
  -d '{
    "from": "client@example.com",
    "subject": "Test task",
    "content": "Please create a landing page by Friday",
    "to": "task-test@agentflow.app",
    "platform": "notion",
    "config": {
      "notion": {
        "apiKey": "secret_...",
        "databaseId": "..."
      }
    }
  }'
```

Expected response:
```json
{
  "success": true,
  "taskUrl": "https://notion.so/page-id",
  "platform": "notion"
}
```

### 3. Test Trello Integration

```bash
curl -X POST https://your-domain.vercel.app/api/config \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "trello",
    "apiKey": "your-trello-api-key",
    "apiToken": "your-trello-token",
    "boardId": "board-id",
    "listId": "list-id"
  }'
```

## 🔒 Security Best Practices

1. **Never commit API keys** to Git
2. **Use environment variables** for all secrets
3. **Rotate API keys** periodically
4. **Enable rate limiting** in production
5. **Use HTTPS** everywhere (Vercel provides this automatically)
6. **Implement authentication** before going live with real customer data
7. **Set up Vercel alerts** for errors and deployments

## 📊 Monitoring

### Vercel Analytics

1. Go to your Vercel project
2. Navigate to the **Analytics** tab
3. View page views, visitor demographics, and performance metrics

### Error Tracking

Consider integrating:
- **Sentry**: [sentry.io](https://sentry.io) - Error tracking
- **LogRocket**: [logrocket.com](https://logrocket.com) - Session replay
- **Vercel Logs**: Built-in logging in Vercel dashboard

## 🔄 Continuous Deployment

Vercel automatically deploys when you push to GitHub:

```bash
git add .
git commit -m "Update payment link"
git push
```

Vercel will detect the push and deploy automatically.

## 🐛 Troubleshooting

### Issue: Deployment fails

**Solution**: Check the build logs in Vercel dashboard for specific errors

### Issue: Environment variables not working

**Solution**: Ensure all environment variables are added in Vercel Settings → Environment Variables, then redeploy

### Issue: Email not sending

**Solution**:
1. Verify SMTP credentials are correct
2. Check firewall rules
3. Test SMTP connection manually
4. Check Vercel function logs

### Issue: Notion/Trello API errors

**Solution**:
1. Verify API keys are correct
2. Ensure database/board is shared with the integration
3. Check rate limits
4. Review API response in function logs

### Issue: Stripe payment link not working

**Solution**:
1. Verify the link is correct in the code
2. Check Stripe dashboard for payment attempts
3. Ensure you're in the correct mode (Test/Live)

## 📈 Next Steps After Launch

1. **Set up analytics** (Google Analytics, PostHog, or Plausible)
2. **Add user authentication** (NextAuth.js, Clerk, or Supabase Auth)
3. **Implement database** (Supabase, PlanetScale, or Neon)
4. **Add customer support** (Intercom, Crisp, or Zendesk)
5. **Set up marketing** (blog, social media, email newsletter)
6. **Gather feedback** from early users
7. **Iterate** based on user feedback

## 🎉 Success Metrics to Track

- **User signups** (via Stripe payments)
- **Tasks created** (per user)
- **Email-to-task conversion rate**
- **Customer churn rate**
- **NPS score** (Net Promoter Score)
- **Average revenue per user (ARPU)**

---

Need help? Check the [README.md](README.md) for setup instructions or contact the App Incubator team.
