# BrendaCakes.com - Deployment Guide

## Overview

This guide covers deploying the BrendaCakes.com full-stack application to production.

## Architecture Summary

```
┌─────────────────┐
│   GoDaddy DNS   │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌──────┐  ┌─────────┐
│Vercel│  │Railway/ │
│      │  │Render/  │
│Next.js  │Fly.io   │
│      │  │         │
│Frontend FastAPI │
└──────┘  └────┬────┘
               │
          ┌────┴────┐
          │         │
          ▼         ▼
     ┌────────┐ ┌──────────┐
     │Postgres│ │Cloudinary│
     │Database│ │  Images  │
     └────────┘ └──────────┘
```

## Step 1: Domain Configuration (GoDaddy)

1. Log into GoDaddy DNS management
2. Add DNS records:

### For Frontend
```
Type: CNAME
Name: @
Value: cname.vercel-dns.com
TTL: 600
```

### For Backend API
```
Type: CNAME
Name: api
Value: [your-backend-host].up.railway.app  # Or Render/Fly.io URL
TTL: 600
```

## Step 2: Backend Deployment

### Option A: Railway (Recommended)

1. **Create Railway Account** at railway.app

2. **Create New Project**
   - Select "Deploy from GitHub repo"
   - Choose your brendacakes repository
   - Set root directory to `/backend`

3. **Add PostgreSQL Database**
   - In Railway dashboard, click "New" → "Database" → "PostgreSQL"
   - Railway will auto-set `DATABASE_URL` environment variable

4. **Configure Environment Variables**
   ```
   DATABASE_URL=[auto-set by Railway]
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ENV=production
   ```

5. **Deploy**
   - Railway auto-deploys on git push
   - Your API will be available at: `https://[your-app].up.railway.app`

### Option B: Render

1. **Create Render Account** at render.com

2. **Create Web Service**
   - Click "New" → "Web Service"
   - Connect GitHub repo
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`

3. **Add PostgreSQL Database**
   - Click "New" → "PostgreSQL"
   - Copy connection string to `DATABASE_URL`

4. **Set Environment Variables** (same as Railway)

### Option C: Fly.io

1. **Install Fly CLI**
   ```bash
   curl -L https://fly.io/install.sh | sh
   ```

2. **Authenticate**
   ```bash
   fly auth login
   ```

3. **Launch from backend directory**
   ```bash
   cd backend
   fly launch
   ```

4. **Set secrets**
   ```bash
   fly secrets set DATABASE_URL=postgresql://...
   fly secrets set CLOUDINARY_CLOUD_NAME=xxx
   ```

## Step 3: Frontend Deployment (Vercel)

1. **Create Vercel Account** at vercel.com

2. **Import Project**
   - Click "New Project"
   - Import from GitHub
   - Select your repository
   - Root Directory: `frontend`
   - Framework Preset: Next.js

3. **Configure Environment Variables**
   ```
   NEXT_PUBLIC_API_URL=https://api.brendacakes.com
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
   ```

4. **Configure Custom Domain**
   - Go to Project Settings → Domains
   - Add `brendacakes.com` and `www.brendacakes.com`
   - Vercel will provide DNS instructions

5. **Deploy**
   - Click "Deploy"
   - Vercel auto-deploys on git push to main

## Step 4: Database Setup

### Option 1: Railway Postgres (Managed)
- Already set up in Step 2
- Backup: Use Railway's Postgres backup feature

### Option 2: Supabase (Free Tier Available)
1. Create account at supabase.com
2. Create new project
3. Copy connection string
4. Set as `DATABASE_URL` in backend

### Initial Data Population

SSH into backend or use database client:

```bash
# Railway example
railway run bash

# Inside container
python
>>> from app.db import engine, Base, SessionLocal
>>> from app.models import MenuItem
>>> Base.metadata.create_all(bind=engine)
>>> # Add sample menu items...
```

## Step 5: Image Storage (Cloudinary)

1. **Create Account** at cloudinary.com (free tier available)

2. **Get Credentials**
   - Dashboard → Settings → Access Keys
   - Copy Cloud Name, API Key, API Secret

3. **Add to Environment Variables**
   - Add to both frontend and backend environments

4. **Create Upload Preset**
   - Settings → Upload → Upload Presets
   - Create unsigned preset for frontend uploads

## Step 6: Testing

### Test Endpoints
```bash
# Health check
curl https://api.brendacakes.com/health

# Get menu
curl https://api.brendacakes.com/menu

# Frontend
open https://brendacakes.com
```

### Test Order Submission
1. Visit https://brendacakes.com/order
2. Fill out form
3. Submit
4. Check database for new order record

## Step 7: Monitoring & Logs

### Vercel
- Dashboard → Project → Logs
- Real-time log streaming

### Railway
- Dashboard → Deployments → Logs
- Metrics and monitoring included

### Render
- Dashboard → Logs
- Metrics available

## Environment Variables Reference

### Frontend (.env.local or Vercel)
```bash
NEXT_PUBLIC_API_URL=https://api.brendacakes.com
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=xxx
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=xxx
```

### Backend (.env or Railway/Render)
```bash
DATABASE_URL=postgresql://user:pass@host:5432/db
REDIS_URL=redis://host:6379  # Optional
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
ENV=production
```

## Cost Estimates

### Free Tier (Hobbyist)
- Vercel: Free (personal projects)
- Railway: $5/month (500 hours)
- Cloudinary: Free (25GB)
- **Total: ~$5/month**

### Production Tier
- Vercel Pro: $20/month
- Railway: $20-30/month
- PostgreSQL: Included
- Cloudinary: $0-99/month
- **Total: $40-150/month**

## Continuous Deployment

Both Vercel and Railway support auto-deployment:

1. Push changes to `main` branch
2. Automatic build and deploy
3. Preview deployments for PRs

## Rollback

### Vercel
- Dashboard → Deployments → Previous Deployment → Promote

### Railway
- Dashboard → Deployments → Rollback

## Security Checklist

- [ ] Environment variables secured (not in git)
- [ ] CORS configured properly in backend
- [ ] Database credentials rotated
- [ ] HTTPS enforced (auto with Vercel/Railway)
- [ ] API rate limiting considered
- [ ] Admin endpoints protected
- [ ] Input validation in place

## Troubleshooting

### Frontend can't connect to backend
- Check `NEXT_PUBLIC_API_URL` is correct
- Verify CORS settings in backend
- Check backend is running

### Database connection errors
- Verify `DATABASE_URL` format
- Check database is running
- Ensure connection limits not exceeded

### Images not loading
- Verify Cloudinary credentials
- Check image URLs in database
- Test Cloudinary dashboard upload

---

**Need Help?** Check platform-specific docs:
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Render Docs](https://render.com/docs)
