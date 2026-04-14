# Frontend - BrendaCakes.com

Next.js frontend for BrendaCakes.com

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.local.example .env.local
```

3. Update `.env.local` with your API URL

4. Run development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Set environment variables in Vercel dashboard:
- `NEXT_PUBLIC_API_URL` - Your FastAPI backend URL (e.g., https://api.brendacakes.com)
