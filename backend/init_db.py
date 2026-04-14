"""
Database initialization script
Run this to populate initial data in the database
"""

from app.db import SessionLocal, engine, Base
from app.models import MenuItem, GalleryItem, Promotion
from datetime import datetime, timedelta

# Create tables
Base.metadata.create_all(bind=engine)

db = SessionLocal()

try:
    # Clear existing data (only for development!)
    db.query(MenuItem).delete()
    db.query(GalleryItem).delete()
    db.query(Promotion).delete()

    # Sample Menu Items
    menu_items = [
        MenuItem(
            name="Classic Vanilla Birthday Cake",
            description="Three-layer vanilla cake with buttercream frosting. Customizable with your choice of colors and decorations.",
            price=65.00,
            category="cakes",
            image_url="https://res.cloudinary.com/demo/image/upload/sample.jpg",
        ),
        MenuItem(
            name="Chocolate Celebration Cake",
            description="Rich chocolate cake with chocolate ganache. Perfect for any celebration.",
            price=70.00,
            category="cakes",
        ),
        MenuItem(
            name="Red Velvet Romance",
            description="Classic red velvet with cream cheese frosting. Elegant and delicious.",
            price=75.00,
            category="cakes",
        ),
        MenuItem(
            name="Custom Wedding Cake",
            description="Multi-tier custom designed wedding cake. Consultation required.",
            price=300.00,
            category="cakes",
        ),
        MenuItem(
            name="Artisan Honey Granola",
            description="Handcrafted granola with honey, oats, almonds, and dried cranberries.",
            price=12.00,
            category="granola",
        ),
        MenuItem(
            name="Cinnamon Spice Granola",
            description="Warm cinnamon granola with pecans and maple syrup.",
            price=12.00,
            category="granola",
        ),
    ]

    db.bulk_save_objects(menu_items)

    # Sample Gallery Items
    gallery_items = [
        GalleryItem(
            title="Rainbow Birthday Cake",
            description="Custom rainbow layer cake for a 5th birthday party",
            image_url="https://res.cloudinary.com/demo/image/upload/sample.jpg",
            category="birthday",
        ),
        GalleryItem(
            title="Elegant Wedding Cake",
            description="Three-tier white wedding cake with gold accents",
            image_url="https://res.cloudinary.com/demo/image/upload/sample.jpg",
            category="wedding",
        ),
        GalleryItem(
            title="Unicorn Dreams Cake",
            description="Magical unicorn-themed cake with pastel colors",
            image_url="https://res.cloudinary.com/demo/image/upload/sample.jpg",
            category="birthday",
        ),
    ]

    db.bulk_save_objects(gallery_items)

    # Sample Promotions
    promotions = [
        Promotion(
            title="Spring Special",
            description="Get 15% off any birthday cake order in March!",
            discount_percent=15,
            code="SPRING15",
            expires_at=datetime.utcnow() + timedelta(days=30),
            active=1,
        ),
        Promotion(
            title="Granola Bundle",
            description="Buy 3 bags of granola, get the 4th free!",
            code="GRANOLA4",
            active=1,
        ),
    ]

    db.bulk_save_objects(promotions)

    db.commit()
    print("✅ Database initialized successfully!")
    print(f"   - Added {len(menu_items)} menu items")
    print(f"   - Added {len(gallery_items)} gallery items")
    print(f"   - Added {len(promotions)} promotions")

except Exception as e:
    print(f"❌ Error initializing database: {e}")
    db.rollback()
finally:
    db.close()
