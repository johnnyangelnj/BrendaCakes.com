# BrendaCakes.com - Full Stack Application

A complete web platform for BrendaCakes - handcrafted celebration cakes and artisan granola.

## 🏗️ Architecture

- **Frontend**: Next.js 14 (React) with TypeScript and Tailwind CSS
- **Backend**: FastAPI (Python) with SQLAlchemy ORM
- **Database**: PostgreSQL
- **Hosting**: 
  - Frontend: Vercel
  - Backend: Railway / Render / Fly.io (Docker)
  - DNS: GoDaddy

## 📁 Project Structure

```
BrendaCakes.com/
├── frontend/           # Next.js application
│   ├── pages/         # Application pages
│   ├── components/    # Reusable React components
│   ├── styles/        # Global styles
│   └── lib/           # Utilities and API client
│
├── backend/           # FastAPI application
│   ├── app/
│   │   ├── routers/   # API route handlers
│   │   ├── models/    # Database models
│   │   ├── schemas/   # Pydantic schemas
│   │   └── main.py    # Application entry point
│   ├── Dockerfile
│   └── docker-compose.yml
│
├── assets/            # Static assets
│   └── logos/         # Brand logos and images
│
├── docs/              # Documentation
│   ├── brand-guide.md
│   ├── project-notes.md
│   └── brendacakes_architecture.docx
│
├── web/               # Static HTML prototypes
└── granola/           # Granola sub-brand assets
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.12+
- Docker and Docker Compose (recommended)

### Frontend Setup

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Update .env.local with your API URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Backend Setup

```bash
cd backend
docker-compose up -d
```

API available at [http://localhost:8000](http://localhost:8000)
- API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

## 📋 Features

### Current Features
- ✅ Landing page with brand showcase
- ✅ Menu/catalog browsing
- ✅ Photo gallery
- ✅ Order inquiry form
- ✅ Promotions display
- ✅ RESTful API with automatic documentation
- ✅ PostgreSQL database with SQLAlchemy
- ✅ Docker development environment

### Coming Soon
- 🔄 Admin dashboard
- 🔄 Payment integration
- 🔄 Email notifications
- 🔄 Image upload to Cloudinary
- 🔄 User authentication
- 🔄 Order tracking

## 🎨 Brand

**BrendaCakes** features a whimsical unicorn chef logo with rainbow candy colors:
- Primary: Candy Pink (#FF6EB4)
- Accents: Sky Blue, Gold, Mint, Lavender
- Typography: Playfair Display (serif) + Lato (sans-serif)

**GranolaBrendaCakes** uses warm earth tones for the granola sub-brand.

See [docs/brand-guide.md](docs/brand-guide.md) for complete guidelines.

## 🌐 API Endpoints

### Menu
- `GET /menu` - List all menu items
- `GET /menu/{id}` - Get menu item details
- `POST /menu` - Create menu item

### Orders
- `POST /orders` - Submit order inquiry
- `GET /orders/{id}` - Get order details
- `GET /orders` - List all orders

### Gallery
- `GET /gallery` - List gallery items
- `POST /gallery` - Upload gallery item

### Promotions
- `GET /promotions` - List active promotions
- `POST /promotions` - Create promotion

## 🚢 Deployment

### Frontend (Vercel)
1. Connect GitHub repository to Vercel
2. Set `NEXT_PUBLIC_API_URL` environment variable
3. Deploy from `frontend/` directory

### Backend (Railway/Render/Fly.io)
1. Connect GitHub repository
2. Set environment variables:
   - `DATABASE_URL`
   - `REDIS_URL` (optional)
   - Cloudinary credentials (for images)
3. Deploy from `backend/` directory

### DNS Configuration (GoDaddy)
- `brendacakes.com` → CNAME → Vercel
- `api.brendacakes.com` → A/CNAME → Backend host

## 📚 Documentation

- [Brand Guide](docs/brand-guide.md) - Brand identity and usage guidelines
- [Project Notes](docs/project-notes.md) - Development notes and decisions
- [Architecture](docs/brendacakes_architecture.docx) - Technical architecture
- [Directory Structure](docs/directory-structure.md) - Project organization

## 👩‍💻 Development

### Frontend Development
```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Production build
npm run lint     # Lint code
```

### Backend Development
```bash
cd backend
docker-compose up              # Start all services
docker-compose down            # Stop services
docker-compose logs api        # View API logs
docker-compose exec db psql -U brendacakes  # Access database
```

## 📄 License

© 2026 BrendaCakes. All rights reserved.

## 💜 Credits

Handcrafted with love by the BrendaCakes team.

---

**Magic in every bite** ✨🦄🎂
