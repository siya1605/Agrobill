from sqlalchemy.orm import Session
from fastapi import HTTPException
import models, schemas
from typing import List
import pandas as pd
from datetime import datetime, timedelta


# ---------------- CREATE ----------------
def create_product(db: Session, product: schemas.ProductCreate):
    # Prevent duplicate barcode
    if product.barcode:
        existing = db.query(models.Product).filter(models.Product.barcode == product.barcode).first()
        if existing:
            raise HTTPException(status_code=400, detail="Product with this barcode already exists")
    
    db_product = models.Product(**product.dict())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

# ---------------- READ ----------------
def get_product(db: Session, product_id: int):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

def get_products(db: Session, skip: int = 0, limit: int = 50):
    return db.query(models.Product).offset(skip).limit(limit).all()

def search_products(db: Session, keyword: str):
    return db.query(models.Product).filter(
        models.Product.name.ilike(f"%{keyword}%") |
        models.Product.category.ilike(f"%{keyword}%") |
        models.Product.barcode.ilike(f"%{keyword}%")
    ).all()

# ---------------- UPDATE ----------------
def update_product(db: Session, product_id: int, product_update: schemas.ProductUpdate):
    product = get_product(db, product_id)

    # Prevent duplicate barcode update
    if product_update.barcode:
        existing = db.query(models.Product).filter(
            models.Product.barcode == product_update.barcode,
            models.Product.id != product_id
        ).first()
        if existing:
            raise HTTPException(status_code=400, detail="Another product with this barcode already exists")

    for key, value in product_update.dict(exclude_unset=True).items():
        setattr(product, key, value)

    db.commit()
    db.refresh(product)
    return product

# ---------------- DELETE ----------------
def delete_product(db: Session, product_id: int):
    product = get_product(db, product_id)
    db.delete(product)
    db.commit()
    return {"message": "✅ Product deleted successfully"}

# ---------------- BULK IMPORT (CSV) ----------------
def bulk_import_products(db: Session, file_path: str):
    df = pd.read_csv(file_path)

    required_columns = {"name", "category", "brand", "barcode", "unit_price", "stock_qty", "expiry_date"}
    if not required_columns.issubset(set(df.columns)):
        raise HTTPException(status_code=400, detail="CSV format invalid. Columns missing!")

    products = []
    skipped = 0
    for _, row in df.iterrows():
        # Skip duplicate barcodes
        if row.get("barcode") and db.query(models.Product).filter(models.Product.barcode == row["barcode"]).first():
            skipped += 1
            continue

        product = models.Product(
            name=row["name"],
            category=row.get("category"),
            brand=row.get("brand"),
            barcode=row.get("barcode"),
            unit_price=float(row.get("unit_price", 0)),
            stock_qty=int(row.get("stock_qty", 0)),
            expiry_date=row.get("expiry_date") if pd.notna(row.get("expiry_date")) else None
        )
        products.append(product)

    db.bulk_save_objects(products)
    db.commit()
    return {"message": f"✅ {len(products)} products imported successfully, ⏭️ {skipped} skipped (duplicates)"}

# ---------------- EXTRA FEATURES ----------------
def get_low_stock_products(db: Session, threshold: int = 5):
    return db.query(models.Product).filter(models.Product.stock_qty <= threshold).all()

def get_expiring_products(db: Session, days: int = 30):
    today = datetime.today().date()
    limit_date = today + timedelta(days=days)
    return db.query(models.Product).filter(
        models.Product.expiry_date != None,
        models.Product.expiry_date <= limit_date
    ).all()
