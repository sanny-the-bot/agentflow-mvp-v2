# AgentFlow MVP - Quick Start Guide

Get AgentFlow up and running in 10 minutes.

## ⚡ Fast Deploy (Vercel + GitHub)

### 1. Push to GitHub
```bash
cd /home/sanny/.openclaw/workspace/projects/agentflow-mvp
git init
git add .
git commit -m "AgentFlow MVP - Initial commit"

# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/agentflow-mvp.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Framework: **Next.js**
4. Click **Deploy** ✅

### 3. Add Environment Variables
In Vercel Dashboard → Your Project → Settings → Environment Variables:

```
OPENAI_API_KEY=sk-your-openai-key-here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@yourdomain.com
```

### 4. Redeploy
Deployments → Click 3 dots → Redeploy

### 5. Set Up Stripe
1. Go to [stripe.com](https://stripe.com)
2. Create product: "AgentFlow Subscription" - $29/month
3. Generate payment link
4. Update in `web/app/page.tsx` (lines 183, 291)

### 6. Test!
1. Visit your Vercel URL
2. Select Notion or Trello
3. Enter your API credentials
4. Get your forwarding email
5. Forward a test email
6. Check your Notion/Trello for the new task!

## 🔑 Get Your API Keys

### Notion
1. https://www.notion.so/my-integrations → New integration
2. Copy "Internal Integration Secret" (your API key)
3. Share database with the integration
4. Copy database ID from URL

### Trello
1. API key: https://trello.com/1/appKey/generate
2. Token: https://trello.com/1/authorize (use your API key)
3. Board ID: From board URL
4. List ID: Call Trello API to get list IDs

### OpenAI
1. https://platform.openai.com/api-keys
2. Create API key
3. Use in environment variables

## 📧 Set Up Email (Gmail)

1. Enable 2-Step Verification
2. https://myaccount.google.com/apppasswords
3. Select Mail → Other → "AgentFlow"
4. Copy 16-character password
5. Use in `SMTP_PASS` environment variable

## 🧪 Test the API

### Test Config Validation
```bash
curl -X POST https://your-url.vercel.app/api/config \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "notion",
    "apiKey": "secret_...",
    "databaseId": "..."
  }'
```

### Test Email Processing
```bash
curl -X POST https://your-url.vercel.app/api/email \
  -H "Content-Type: application/json" \
  -d '{
    "from": "client@example.com",
    "subject": "Need a website by Friday",
    "content": "Please build a landing page for our new product launch",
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

## 📚 Documentation

- **README.md** - Full documentation
- **DEPLOYMENT.md** - Detailed deployment guide
- **BUILD_REPORT.md** - Build summary and specs

## 💰 Pricing

- **Cost per user/month**: ~$0.12
- **Price**: $29/month
- **Profit margin**: ~99.6%

## 🚀 Launch Checklist

- [ ] Deployed to Vercel
- [ ] Environment variables set
- [ ] Stripe payment link created
- [ ] Payment link updated in code
- [ ] Test email-to-task flow
- [ ] Verify auto-response emails
- [ ] Test on mobile
- [ ] Set up analytics (optional)

---

Need help? See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.
