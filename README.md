# StarNest - Your Personal Universe

A beautiful, emotional universe diary app where every day grows into a planet of your own.

## Features

- **Daily Journaling**: Upload photos, share music, track activities, moods, and write one-line diaries
- **AI Pet Companion**: Meet Star, your emotional AI companion who lives in your universe
- **Personal World Visualization**: Watch your universe come alive with mood-based visual effects
- **AI-Generated Memories**: Weekly, monthly, and yearly reflections powered by AI
- **Social Features**: Explore friends' universes, send stars, and leave comments
- **Membership System**: Free, Plus, and Pro tiers with premium features
- **Beautiful UI**: Immersive universe aesthetic with animations and glassmorphism

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: OpenAI API
- **Database**: Cloudflare D1 (SQLite)
- **Storage**: Cloudflare R2
- **Payments**: Stripe, Alipay
- **Deployment**: Cloudflare Pages

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Cloudflare account (for D1, R2, Pages)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/starnest.git
cd starnest
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys:
```env
OPENAI_API_KEY=your_openai_key
STRIPE_SECRET_KEY=your_stripe_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_public_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
CLOUDFLARE_R2_ACCESS_KEY=your_r2_key
CLOUDFLARE_R2_SECRET_KEY=your_r2_secret
```

### Local Development

1. Run the development server:
```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser

### Database Setup (Local)

Initialize the local D1 database:
```bash
npx wrangler d1 execute starnest-db --local --file=db/schema.sql
```

### Database Setup (Production)

1. Create a D1 database:
```bash
npx wrangler d1 create starnest-db
```

2. Update `wrangler.toml` with the database ID

3. Run migrations:
```bash
npx wrangler d1 execute starnest-db --file=db/schema.sql
```

### Cloudflare Setup

#### D1 Database

```bash
# Create database
npx wrangler d1 create starnest-db

# Get database ID and update wrangler.toml
# Then run schema
npx wrangler d1 execute starnest-db --file=db/schema.sql
```

#### R2 Storage

```bash
# Create R2 bucket
npx wrangler r2 bucket create starnest-uploads

# Get access keys from Cloudflare dashboard
# Add to environment variables
```

#### Deploy to Cloudflare Pages

```bash
# Build the project
npm run build

# Deploy (requires Wrangler CLI)
npx wrangler pages deploy .next
```

Or use the Cloudflare Dashboard:
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `.next`
4. Add environment variables

### Environment Variables (Production)

Set secrets via Wrangler:

```bash
npx wrangler secret put OPENAI_API_KEY --namespace production
npx wrangler secret put STRIPE_SECRET_KEY --namespace production
npx wrangler secret put STRIPE_WEBHOOK_SECRET --namespace production
```

## Stripe Setup

1. Create a Stripe account and get API keys
2. Create products and prices for:
   - Plus Plan ($9/month)
   - Pro Plan ($19/month)
3. Set up webhooks for:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Update `STRIPE_PRICE_PLUS` and `STRIPE_PRICE_PRO` in your environment

## Project Structure

```
starnest/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── login/page.tsx     # Login page
│   ├── today/page.tsx     # Daily entry page
│   ├── world/page.tsx     # Personal world page
│   ├── pet/page.tsx       # AI pet page
│   ├── memories/page.tsx  # Memories page
│   ├── friends/page.tsx   # Friends page
│   ├── membership/page.tsx# Membership page
│   ├── settings/page.tsx  # Settings page
│   └── api/               # API routes
├── components/            # Reusable components
├── lib/                   # Utilities and integrations
├── db/                    # Database schema
├── types/                 # TypeScript types
└── public/                # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Mock Data

The app includes mock data for MVP testing:
- Mock user account
- Sample daily entries
- Pre-generated memories
- AI pet conversations
- Mock friends list

All features work with mock data when APIs are not configured.

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

Made with ✨ by the StarNest team