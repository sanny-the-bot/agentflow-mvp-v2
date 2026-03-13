#!/bin/bash
# AgentFlow MVP Deployment Script

set -e

echo "🚀 Deploying AgentFlow MVP to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if logged in
echo "🔐 Checking Vercel authentication..."
if ! vercel whoami &> /dev/null; then
    echo "Please login to Vercel:"
    vercel login
fi

# Deploy to production
echo "🚀 Deploying to production..."
vercel --prod --yes

echo "✅ Deployment complete!"
echo ""
echo "Next steps:"
echo "1. Add environment variables in Vercel dashboard:"
echo "   - OPENAI_API_KEY"
echo "   - SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS"
echo "   - EMAIL_FROM"
echo ""
echo "2. Create Stripe payment link: https://dashboard.stripe.com/"
echo ""
echo "3. Update payment link in web/app/page.tsx"
