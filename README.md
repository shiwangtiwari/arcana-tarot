# Arcana Tarot — Website

A full-featured tarot reading & e-commerce website built with Next.js 14, TypeScript, and Tailwind CSS.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, sessions, shop preview, testimonials |
| `/shop` | Product listing with filter & search |
| `/product/[slug]` | Product detail page with add-to-cart |
| `/booking` | 3-step live session booking flow |
| `/checkout` | Cart & checkout with Stripe |
| `/blog` | Articles & teachings |
| `/blog/[id]` | Individual blog post |
| `/about` | Reader bio & contact form |
| `/dashboard` | Client account — orders & sessions |
| `/admin` | Admin panel — orders, analytics, sessions |

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Custom CSS Variables
- **Language**: TypeScript
- **Icons**: Lucide React
- **Fonts**: Cinzel (display) + Cormorant Garamond (body) + Inter (UI)

## Deploy to Vercel

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit — Arcana Tarot"
git remote add origin https://github.com/YOUR_USERNAME/arcana-tarot.git
git push -u origin main
```

### Step 2 — Import on Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Framework: Next.js (auto-detected)
4. Click **Deploy**

### Step 3 — Environment Variables (optional for full functionality)
Copy `.env.example` → `.env.local` and fill in your keys.
For the demo deploy, everything works without env vars — payment and booking use mock UIs.

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Design System

**Colors:**
- Obsidian `#0A0A0F` — primary background
- Gold `#C9A84C` — accent & highlights
- Ivory `#F5F0E8` — primary text
- Mystic `#6B4FA0` — subtle purple accents

**Typography:**
- Display: Cinzel (Google Fonts)
- Body: Cormorant Garamond
- UI: Inter

## Next Steps to Go Live

1. **Stripe**: Add real API keys, create products in Stripe Dashboard
2. **Database**: Set up Neon PostgreSQL, run `npx prisma migrate`
3. **Auth**: Configure NextAuth with Google OAuth
4. **Video**: Add Daily.co API key for live session rooms
5. **Email**: Connect Resend for booking confirmations
6. **Domain**: Add your custom domain in Vercel dashboard
7. **Images**: Replace placeholder cards with real product photos in `/public/images/`

## Customization

- Edit `src/lib/data.ts` to update products, sessions, and testimonials
- Edit `src/app/globals.css` to change colors/fonts
- Edit `src/app/about/page.tsx` to add your photo and bio
