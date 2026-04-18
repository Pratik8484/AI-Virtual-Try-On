"""Seed the database with products and download real images from Unsplash."""

import json
import os
import urllib.request

from database import SessionLocal, engine, Base
from models import Product

STATIC_DIR = os.path.join(os.path.dirname(__file__), "static", "products")

PRODUCTS = [
    # ── Men's T-Shirts ──────────────────────────────────────────────
    {"name": "Classic White T-Shirt", "category": "men", "price": 999, "colors": ["White", "Black", "Grey"], "sizes": ["S", "M", "L", "XL"], "rating": 4.4, "available": True, "image_filename": "men-tshirt-white.jpg", "image_url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop"},
    {"name": "Black Crew Neck Tee", "category": "men", "price": 1199, "colors": ["Black", "Navy"], "sizes": ["S", "M", "L", "XL"], "rating": 4.3, "available": True, "image_filename": "men-tshirt-black.jpg", "image_url": "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop"},
    {"name": "Striped Polo T-Shirt", "category": "men", "price": 1499, "colors": ["Blue", "Red", "Green"], "sizes": ["S", "M", "L", "XL"], "rating": 4.5, "available": True, "image_filename": "men-tshirt-polo.jpg", "image_url": "https://images.unsplash.com/photo-1625910513413-5fc42f04e687?w=400&h=500&fit=crop"},
    {"name": "Graphic Print Tee", "category": "men", "price": 1299, "colors": ["White", "Black", "Yellow"], "sizes": ["S", "M", "L", "XL"], "rating": 4.2, "available": True, "image_filename": "men-tshirt-graphic.jpg", "image_url": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop"},
    {"name": "V-Neck Casual Tee", "category": "men", "price": 899, "colors": ["Grey", "Blue", "White"], "sizes": ["S", "M", "L"], "rating": 4.1, "available": True, "image_filename": "men-tshirt-vneck.jpg", "image_url": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=500&fit=crop"},

    # ── Men's Shirts ─────────────────────────────────────────────────
    {"name": "Classic Cotton Shirt", "category": "men", "price": 2999, "colors": ["White", "Blue", "Black"], "sizes": ["S", "M", "L", "XL"], "rating": 4.5, "available": True, "image_filename": "men-shirt-cotton.jpg", "image_url": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop"},
    {"name": "Oxford Button-Down", "category": "men", "price": 3499, "colors": ["Blue", "White", "Pink"], "sizes": ["S", "M", "L", "XL"], "rating": 4.6, "available": True, "image_filename": "men-shirt-oxford.jpg", "image_url": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop"},
    {"name": "Linen Casual Shirt", "category": "men", "price": 2799, "colors": ["Cream", "Blue", "Green"], "sizes": ["S", "M", "L", "XL"], "rating": 4.4, "available": True, "image_filename": "men-shirt-linen.jpg", "image_url": "https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=400&h=500&fit=crop"},
    {"name": "Flannel Check Shirt", "category": "men", "price": 2499, "colors": ["Red", "Blue", "Green"], "sizes": ["S", "M", "L", "XL"], "rating": 4.3, "available": True, "image_filename": "men-shirt-flannel.jpg", "image_url": "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=400&h=500&fit=crop"},
    {"name": "Slim Fit Formal Shirt", "category": "men", "price": 3299, "colors": ["White", "Blue"], "sizes": ["S", "M", "L", "XL"], "rating": 4.7, "available": True, "image_filename": "men-shirt-formal.jpg", "image_url": "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&h=500&fit=crop"},

    # ── Men's Jackets ────────────────────────────────────────────────
    {"name": "Denim Jacket", "category": "men", "price": 5999, "colors": ["Blue", "Black"], "sizes": ["S", "M", "L", "XL"], "rating": 4.7, "available": True, "image_filename": "men-jacket-denim.jpg", "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop"},
    {"name": "Bomber Jacket", "category": "men", "price": 4999, "colors": ["Black", "Green", "Navy"], "sizes": ["S", "M", "L", "XL"], "rating": 4.5, "available": True, "image_filename": "men-jacket-bomber.jpg", "image_url": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop"},
    {"name": "Leather Biker Jacket", "category": "men", "price": 8999, "colors": ["Black", "Brown"], "sizes": ["S", "M", "L", "XL"], "rating": 4.8, "available": True, "image_filename": "men-jacket-leather.jpg", "image_url": "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&h=500&fit=crop"},

    # ── Men's Pants ──────────────────────────────────────────────────
    {"name": "Formal Trousers", "category": "men", "price": 3999, "colors": ["Black", "Navy", "Grey"], "sizes": ["30", "32", "34", "36"], "rating": 4.3, "available": True, "image_filename": "men-pants-formal.jpg", "image_url": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop"},
    {"name": "Slim Fit Jeans", "category": "men", "price": 3499, "colors": ["Blue", "Black", "Grey"], "sizes": ["30", "32", "34", "36"], "rating": 4.5, "available": True, "image_filename": "men-pants-jeans.jpg", "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop"},
    {"name": "Chino Pants", "category": "men", "price": 2999, "colors": ["Khaki", "Navy", "Olive"], "sizes": ["30", "32", "34", "36"], "rating": 4.4, "available": True, "image_filename": "men-pants-chino.jpg", "image_url": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop"},

    # ── Men's Shorts ─────────────────────────────────────────────────
    {"name": "Cargo Shorts", "category": "men", "price": 1999, "colors": ["Khaki", "Black", "Olive"], "sizes": ["S", "M", "L", "XL"], "rating": 4.2, "available": True, "image_filename": "men-shorts-cargo.jpg", "image_url": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop"},
    {"name": "Denim Shorts", "category": "men", "price": 1799, "colors": ["Blue", "Black"], "sizes": ["S", "M", "L", "XL"], "rating": 4.3, "available": True, "image_filename": "men-shorts-denim.jpg", "image_url": "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=400&h=500&fit=crop"},

    # ── Women's Tops ─────────────────────────────────────────────────
    {"name": "Casual Blouse", "category": "women", "price": 2499, "colors": ["Pink", "White", "Yellow"], "sizes": ["XS", "S", "M", "L"], "rating": 4.4, "available": True, "image_filename": "women-top-blouse.jpg", "image_url": "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop"},
    {"name": "Crop Top", "category": "women", "price": 1499, "colors": ["White", "Black", "Red"], "sizes": ["XS", "S", "M", "L"], "rating": 4.3, "available": True, "image_filename": "women-top-crop.jpg", "image_url": "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=400&h=500&fit=crop"},
    {"name": "Peplum Top", "category": "women", "price": 1999, "colors": ["Black", "Navy", "Wine"], "sizes": ["XS", "S", "M", "L"], "rating": 4.5, "available": True, "image_filename": "women-top-peplum.jpg", "image_url": "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=500&fit=crop"},
    {"name": "Printed Tunic", "category": "women", "price": 2299, "colors": ["Blue", "Green", "Orange"], "sizes": ["XS", "S", "M", "L"], "rating": 4.2, "available": True, "image_filename": "women-top-tunic.jpg", "image_url": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop"},
    {"name": "Off-Shoulder Top", "category": "women", "price": 1799, "colors": ["White", "Black", "Pink"], "sizes": ["XS", "S", "M", "L"], "rating": 4.4, "available": True, "image_filename": "women-top-offshoulder.jpg", "image_url": "https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=400&h=500&fit=crop"},

    # ── Women's Dresses ──────────────────────────────────────────────
    {"name": "Elegant Maxi Dress", "category": "women", "price": 4999, "colors": ["Red", "Black", "Navy"], "sizes": ["XS", "S", "M", "L"], "rating": 4.6, "available": True, "image_filename": "women-dress-maxi.jpg", "image_url": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop"},
    {"name": "Floral Summer Dress", "category": "women", "price": 3499, "colors": ["Yellow", "Pink", "Blue"], "sizes": ["XS", "S", "M", "L"], "rating": 4.5, "available": True, "image_filename": "women-dress-floral.jpg", "image_url": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop"},
    {"name": "A-Line Midi Dress", "category": "women", "price": 3999, "colors": ["Black", "Wine", "Teal"], "sizes": ["XS", "S", "M", "L"], "rating": 4.7, "available": True, "image_filename": "women-dress-midi.jpg", "image_url": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop"},
    {"name": "Bodycon Party Dress", "category": "women", "price": 4499, "colors": ["Black", "Red", "Gold"], "sizes": ["XS", "S", "M", "L"], "rating": 4.4, "available": True, "image_filename": "women-dress-bodycon.jpg", "image_url": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop"},

    # ── Women's Skirts ───────────────────────────────────────────────
    {"name": "Pleated Skirt", "category": "women", "price": 2999, "colors": ["Black", "Navy", "Pink"], "sizes": ["XS", "S", "M", "L"], "rating": 4.5, "available": True, "image_filename": "women-skirt-pleated.jpg", "image_url": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=500&fit=crop"},
    {"name": "Denim Mini Skirt", "category": "women", "price": 2499, "colors": ["Blue", "Black"], "sizes": ["XS", "S", "M", "L"], "rating": 4.3, "available": True, "image_filename": "women-skirt-denim.jpg", "image_url": "https://images.unsplash.com/photo-1592301933927-35b597393c0a?w=400&h=500&fit=crop"},

    # ── Women's Pants ────────────────────────────────────────────────
    {"name": "High-Waist Trousers", "category": "women", "price": 3499, "colors": ["Black", "Beige", "Navy"], "sizes": ["XS", "S", "M", "L"], "rating": 4.5, "available": True, "image_filename": "women-pants-highwaist.jpg", "image_url": "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop"},
    {"name": "Palazzo Pants", "category": "women", "price": 2999, "colors": ["Black", "White", "Olive"], "sizes": ["XS", "S", "M", "L"], "rating": 4.4, "available": True, "image_filename": "women-pants-palazzo.jpg", "image_url": "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop"},

    # ── Women's Jackets ──────────────────────────────────────────────
    {"name": "Cropped Denim Jacket", "category": "women", "price": 4999, "colors": ["Blue", "White", "Black"], "sizes": ["XS", "S", "M", "L"], "rating": 4.6, "available": True, "image_filename": "women-jacket-denim.jpg", "image_url": "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=400&h=500&fit=crop"},
    {"name": "Blazer", "category": "women", "price": 5999, "colors": ["Black", "Navy", "Cream"], "sizes": ["XS", "S", "M", "L"], "rating": 4.7, "available": True, "image_filename": "women-jacket-blazer.jpg", "image_url": "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop"},

    # ── Children's T-Shirts ──────────────────────────────────────────
    {"name": "Kids Rainbow Tee", "category": "child", "price": 799, "colors": ["Blue", "Pink", "Yellow"], "sizes": ["2-3Y", "4-5Y", "6-7Y"], "rating": 4.8, "available": True, "image_filename": "child-tshirt-rainbow.jpg", "image_url": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop"},
    {"name": "Cartoon Print Tee", "category": "child", "price": 699, "colors": ["White", "Blue", "Red"], "sizes": ["2-3Y", "4-5Y", "6-7Y"], "rating": 4.6, "available": True, "image_filename": "child-tshirt-cartoon.jpg", "image_url": "https://images.unsplash.com/photo-1543854589-fdd4d2e38d76?w=400&h=500&fit=crop"},
    {"name": "Striped Kids Polo", "category": "child", "price": 999, "colors": ["Navy", "Red", "Green"], "sizes": ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], "rating": 4.5, "available": True, "image_filename": "child-tshirt-polo.jpg", "image_url": "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=400&h=500&fit=crop"},
    {"name": "Plain Cotton Kids Tee", "category": "child", "price": 599, "colors": ["Pink", "Blue", "White"], "sizes": ["2-3Y", "4-5Y", "6-7Y"], "rating": 4.4, "available": True, "image_filename": "child-tshirt-plain.jpg", "image_url": "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=500&fit=crop"},

    # ── Children's Shirts ────────────────────────────────────────────
    {"name": "Kids Check Shirt", "category": "child", "price": 1299, "colors": ["Blue", "Red"], "sizes": ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], "rating": 4.5, "available": True, "image_filename": "child-shirt-check.jpg", "image_url": "https://images.unsplash.com/photo-1519456264917-42d0aa2e0625?w=400&h=500&fit=crop"},

    # ── Children's Pants / Shorts ────────────────────────────────────
    {"name": "Kids Jeans", "category": "child", "price": 1499, "colors": ["Blue", "Black"], "sizes": ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], "rating": 4.3, "available": True, "image_filename": "child-pants-jeans.jpg", "image_url": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop&q=80"},
    {"name": "Kids Cargo Shorts", "category": "child", "price": 999, "colors": ["Khaki", "Navy", "Olive"], "sizes": ["2-3Y", "4-5Y", "6-7Y"], "rating": 4.4, "available": True, "image_filename": "child-shorts-cargo.jpg", "image_url": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop&q=80"},

    # ── Children's Jackets ───────────────────────────────────────────
    {"name": "Kids Puffer Jacket", "category": "child", "price": 2499, "colors": ["Red", "Blue", "Black"], "sizes": ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], "rating": 4.7, "available": True, "image_filename": "child-jacket-puffer.jpg", "image_url": "https://images.unsplash.com/photo-1544923246-77307dd270cb?w=400&h=500&fit=crop"},
]


def download_image(url: str, filepath: str):
    if os.path.exists(filepath) and os.path.getsize(filepath) > 5000:
        return True
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            with open(filepath, "wb") as f:
                f.write(resp.read())
        return True
    except Exception as e:
        print(f"  Failed to download: {e}")
        return False


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    os.makedirs(STATIC_DIR, exist_ok=True)

    # Clear existing products to re-seed
    db.query(Product).delete()
    db.commit()

    for p in PRODUCTS:
        filepath = os.path.join(STATIC_DIR, p["image_filename"])
        print(f"  {p['image_filename']}...", end=" ")
        ok = download_image(p["image_url"], filepath)
        print("OK" if ok else "SKIPPED")

        product = Product(
            name=p["name"],
            category=p["category"],
            price=p["price"],
            colors=json.dumps(p["colors"]),
            sizes=json.dumps(p["sizes"]),
            rating=p["rating"],
            available=p["available"],
            image_filename=p["image_filename"],
        )
        db.add(product)

    db.commit()
    db.close()
    print(f"\nSeeded {len(PRODUCTS)} products with real images.")


if __name__ == "__main__":
    seed()
