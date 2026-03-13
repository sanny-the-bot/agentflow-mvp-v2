# AgentFlow MVP - Email-to-Task Agent for Freelancers

Turn client emails into tasks in Notion or Trello automatically.

## 🚀 Features

- **Email Forwarding**: Forward client emails to create tasks instantly
- **AI Processing**: GPT-4 extracts task details, deadlines, and priority
- **Dual Platform Support**: Works with Notion and Trello
- **Auto-Response**: Clients receive automatic confirmation emails
- **Simple Setup**: No-code web UI, configure in under 5 minutes

## 🛠 Tech Stack

- **Frontend**: React + Next.js 15 + Tailwind CSS
- **Backend**: Next.js API Routes + Vercel AI SDK
- **AI**: OpenAI GPT-4o Mini
- **Integrations**: Notion API, Trello API
- **Deployment**: Vercel
- **Payments**: Stripe (payment link)

## 📦 Installation

### Prerequisites

- Node.js 18+
- Notion API key (for Notion integration) OR Trello API key + token
- OpenAI API key

### Local Development

1. Clone the repository:
```bash
cd /home/sanny/.openclaw/workspace/projects/agentflow-mvp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create .env.local in both api/ and web/ directories
# api/.env.local:
OPENAI_API_KEY=your-openai-api-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@agentflow.app
NODE_ENV=development

# web/.env.local:
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

4. Run development servers:
```bash
# Terminal 1 - API
cd api && npm run dev

# Terminal 2 - Web
cd web && npm run dev
```

5. Open http://localhost:3000

## 🚀 Deployment to Vercel

### Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Environment Variables for Production

In Vercel dashboard, add these environment variables:

```
OPENAI_API_KEY=your-production-openai-key
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
EMAIL_FROM=noreply@yourdomain.com
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://your-domain.vercel.app/api
```

## 💳 Stripe Payment Setup

1. Create a Stripe account (test mode for development)
2. Create a product: "AgentFlow Subscription" - $29/month
3. Create a payment link
4. Replace payment link in `web/app/page.tsx`:
```tsx
// Line ~183
href="https://buy.stripe.com/your-payment-link"
```

5. Replace in `api/app/api/email/route.ts` if needed

## 🔧 API Endpoints

### POST /api/email
Process incoming email and create task.

**Request:**
```json
{
  "from": "client@example.com",
  "subject": "Website redesign project",
  "content": "Need a new landing page...",
  "to": "task-abc123@agentflow.app",
  "platform": "notion",
  "config": {
    "notion": {
      "apiKey": "secret_...",
      "databaseId": "..."
    }
  }
}
```

**Response:**
```json
{
  "success": true,
  "taskUrl": "https://notion.so/page-id",
  "platform": "notion"
}
```

### POST /api/config
Validate platform credentials.

**Request:**
```json
{
  "platform": "notion",
  "apiKey": "secret_...",
  "databaseId": "..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Notion configuration validated"
}
```

## 📊 Architecture

```
agentflow-mvp/
├── api/                 # Next.js API server
│   ├── app/
│   │   └── api/
│   │       ├── email/  # Email processing endpoint
│   │       └── config/ # Config validation
│   └── lib/
│       ├── agent.ts    # AI task extraction
│       ├── notion.ts   # Notion integration
│       ├── trello.ts   # Trello integration
│       └── email.ts    # Email sender
└── web/                 # React frontend
    ├── app/
    │   ├── page.tsx    # Main landing/setup flow
    │   └── layout.tsx
    └── components/
        ├── PlatformSelector.tsx
        ├── ConfigForm.tsx
        └── EmailForwarding.tsx
```

## 🔑 Getting API Keys

### Notion
1. Go to https://www.notion.so/my-integrations
2. Click "New integration"
3. Give it a name and permissions
4. Copy "Internal Integration Secret" (this is your API key)
5. Share your database with this integration

### Trello
1. Get API key: https://trello.com/1/appKey/generate
2. Get token: https://trello.com/1/authorize?expiration=never&name=AgentFlow&scope=read,write&response_type=token&key=YOUR_API_KEY
3. Get board ID from URL: trello.com/b/BOARD_ID/board-name
4. Get list IDs: https://api.trello.com/1/boards/BOARD_ID/lists?key=KEY&token=TOKEN

### OpenAI
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Use GPT-4o Mini for cost efficiency

## 📈 Cost Estimates

**Per Task (assuming 100 tasks/month):**
- OpenAI GPT-4o Mini: ~$0.0002 per email
- Notion API: Free tier (10,000 requests/day)
- Trello API: Free tier (250 requests/day)
- Email (SendGrid/Resend): ~$0.001 per email

**Total Monthly Cost (100 tasks):** ~$0.12
**With 10 customers @ $29/mo:** $290 revenue

## 🧪 Testing

### Test Notion Integration
```bash
curl -X POST http://localhost:3000/api/config \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "notion",
    "apiKey": "secret_...",
    "databaseId": "..."
  }'
```

### Test Email Processing
```bash
curl -X POST http://localhost:3000/api/email \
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

## 🎯 Next Steps for Full Build

1. **User Authentication**: Add login/signup
2. **Multi-Platform Support**: Add Asana, Monday.com
3. **Email Inbox Integration**: Direct Gmail/Outlook connection
4. **Workflow Builder**: Visual drag-and-drop editor
5. **Team Features**: Multiple users, permissions
6. **Analytics**: Task volume, response time metrics

## 📝 License

Proprietary - App Incubator

## 🤝 Support

For issues or questions, contact the team at App Incubator.
