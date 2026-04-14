# Backend - BrendaCakes API

FastAPI backend for BrendaCakes.com

## Features

- FastAPI framework with automatic API documentation
- PostgreSQL database with SQLAlchemy ORM
- Docker and docker-compose for local development
- RESTful API endpoints for menu, orders, gallery, and promotions

## Getting Started

### Option 1: Docker (Recommended)

1. Copy environment file:
```bash
cp .env.example .env
```

2. Start services:
```bash
docker-compose up -d
```

The API will be available at http://localhost:8000
- API Docs: http://localhost:8000/docs
- Alternative Docs: http://localhost:8000/redoc

3. Stop services:
```bash
docker-compose down
```

### Option 2: Local Development

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Set up PostgreSQL database and update `.env`:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. Run the server:
```bash
uvicorn app.main:app --reload
```

## API Endpoints

### Menu
- `GET /menu` - Get all menu items
- `GET /menu/{id}` - Get specific menu item
- `POST /menu` - Create menu item (admin)

### Orders
- `POST /orders` - Submit order inquiry
- `GET /orders/{id}` - Get order by ID
- `GET /orders` - List all orders (admin)

### Gallery
- `GET /gallery` - Get all gallery items
- `GET /gallery/{id}` - Get specific gallery item
- `POST /gallery` - Upload gallery item (admin)

### Promotions
- `GET /promotions` - Get active promotions
- `GET /promotions/{id}` - Get specific promotion
- `POST /promotions` - Create promotion (admin)

## Database Schema

The application uses the following main tables:
- `menu_items` - Catalog of cakes and products
- `orders` - Customer order inquiries
- `gallery_items` - Photo gallery images
- `promotions` - Active promotions and discounts

## Deployment

### Railway / Render / Fly.io

1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Environment Variables for Production
- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string (optional)
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
