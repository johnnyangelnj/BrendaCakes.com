from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import menu, orders, gallery, promotions, auth
from app.db import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="BrendaCakes API",
    description="Backend API for BrendaCakes.com - Handcrafted celebration cakes and artisan granola",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://brendacakes.com",
        "https://www.brendacakes.com"
    ],  # Update with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, tags=["Authentication"])
app.include_router(menu.router, prefix="/menu", tags=["Menu"])
app.include_router(orders.router, prefix="/orders", tags=["Orders"])
app.include_router(gallery.router, prefix="/gallery", tags=["Gallery"])
app.include_router(promotions.router, prefix="/promotions", tags=["Promotions"])


@app.get("/")
def read_root():
    return {"message": "Welcome to BrendaCakes API", "docs": "/docs", "health": "ok"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
