# BrendaCakes.com 🎂✨

> **Handcrafted celebration cakes and artisan granola - Magic in every bite**

A complete full-stack web platform for BrendaCakes - featuring custom cakes, artisan granola, and a delightful shopping experience.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue)](https://www.docker.com/)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.12+
- Docker and Docker Compose

### Start Backend
```bash
cd backend
docker-compose up -d
sleep 10
docker-compose exec api python init_db.py
```

### Start Frontend
```bash
cd frontend
npm install
npm run dev
```

**Open http://localhost:3000** 🎉

👉 **[Read the Complete Getting Started Guide](docs/getting-started.md)**

## 📚 Documentation

All documentation is organized in the [`/docs`](docs/) directory:

### Essential Docs
- **[📖 Documentation Index](docs/INDEX.md)** - Complete documentation guide
- **[🚀 Getting Started](docs/getting-started.md)** - Setup and local development
- **[📋 Project Overview](docs/project-overview.md)** - Architecture and features
- **[🚢 Deployment Guide](docs/deployment-guide.md)** - Production deployment
- **[🎨 Brand Guide](docs/brand-guide.md)** - Brand identity and usage

### Additional Resources
- **[📁 Directory Structure](docs/directory-structure.md)** - File organization
- **[📝 Project Notes](docs/project-notes.md)** - Development log
- **[🏗️ Architecture](docs/brendacakes_architecture.docx)** - Technical architecture

## 🏗️ Project Structure

```
BrendaCakes.com/
├── frontend/              # Next.js app (TypeScript + Tailwind)
│   ├── pages/            # Application routes
│   ├── components/       # React components
│   └── lib/              # API client & utilities
│
├── backend/              # FastAPI app (Python)
│   ├── app/
│   │   ├── routers/     # API endpoints
│   │   ├── models/      # Database models
│   │   └── schemas/     # Pydantic schemas
│   └── docker-compose.yml
│
├── docs/                 # 📚 All documentation
├── assets/               # Brand assets & logos
├── web/                  # Static HTML prototypes
└── granola/              # Granola sub-brand assets
```

## ✨ Features

### Current Features
- ✅ Beautiful landing page with brand showcase
- ✅ Menu/catalog browsing with database integration
- ✅ Photo gallery for showcasing creations
- ✅ Order inquiry form with validation
- ✅ Promotions and special offers display
- ✅ RESTful API with automatic documentation
- ✅ PostgreSQL database with SQLAlchemy ORM
- ✅ Docker development environment
- ✅ Responsive design with brand colors

### Coming Soon
- 🔄 Admin dashboard for content management
- 🔄 Payment integration (Stripe)
- 🔄 Email notifications
- 🔄 Image upload to Cloudinary
- 🔄 User authentication
- 🔄 Order tracking system

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with SSR
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **PostgreSQL** - Production database
- **Pydantic** - Data validation
- **Docker** - Containerization

### Hosting (Recommended)
- **Vercel** - Frontend hosting
- **Railway/Render** - Backend hosting
- **GoDaddy** - DNS management
- **Cloudinary** - Image storage

## 🎨 Brand Identity

**BrendaCakes** features a whimsical unicorn chef with rainbow candy colors:
- 🎨 Primary: Candy Pink (#FF6EB4)
- 🌈 Accents: Sky Blue, Gold, Mint, Lavender
- 📝 Typography: Playfair Display + Lato

See the complete [Brand Guide](docs/brand-guide.md) for guidelines.

## 📖 API Documentation

When the backend is running, interactive API documentation is available at:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Main Endpoints
- `GET /menu` - Browse menu items
- `POST /orders` - Submit order inquiry
- `GET /gallery` - View photo gallery
- `GET /promotions` - Active promotions

## 🚢 Deployment

Deploy to production in minutes:

1. **Backend** → Railway/Render/Fly.io (Docker)
2. **Frontend** → Vercel (Next.js)
3. **DNS** → GoDaddy configuration
4. **Images** → Cloudinary

**[Read the Deployment Guide](docs/deployment-guide.md)** for detailed instructions.

## 🤝 Development

### Backend Commands
```bash
cd backend
docker-compose up -d          # Start services
docker-compose down           # Stop services
docker-compose logs -f api    # View logs
docker-compose exec api python init_db.py  # Initialize database
```

### Frontend Commands
```bash
cd frontend
npm run dev        # Development server
npm run build      # Production build
npm run lint       # Lint code
```

## 📊 Project Status

- **Version**: 1.0.0
- **Status**: Production Ready
- **Last Updated**: April 11, 2026
- **License**: Proprietary (© 2026 BrendaCakes)

## 🐛 Troubleshooting

Common issues and solutions are in the [Getting Started Guide](docs/getting-started.md#-troubleshooting).

Quick fixes:
```bash
# Backend won't start
cd backend && docker-compose down && docker-compose up -d

# Frontend errors
cd frontend && rm -rf node_modules && npm install

# Database issues
cd backend && docker-compose exec api python init_db.py
```

## 📞 Support

- **Documentation**: [docs/INDEX.md](docs/INDEX.md)
- **Issues**: Check [Project Notes](docs/project-notes.md)
- **API Docs**: http://localhost:8000/docs (when running)

## 🙏 Acknowledgments

Built with modern web technologies and a sprinkle of magic ✨

---

**Every moment is worth celebrating** 💜

© 2026 BrendaCakes. All rights reserved.
