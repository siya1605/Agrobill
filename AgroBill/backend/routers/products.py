from fastapi import APIRouter, Depends, UploadFile, File, Query
from sqlalchemy.orm import Session
import crud, schemas, database
import shutil
import os
from typing import Optional


router = APIRouter(prefix="/products", tags=["Products"])

# Dependency to get DB session
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ---------------- CRUD ROUTES ----------------
@router.post("/", response_model=schemas.Product)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    return crud.create_product(db, product)

@router.get("/", response_model=list[schemas.Product])
def read_products(skip: int = 0, limit: int = 50, db: Session = Depends(get_db)):
    return crud.get_products(db, skip=skip, limit=limit)

@router.get("/{product_id}", response_model=schemas.Product)
def read_product(product_id: int, db: Session = Depends(get_db)):
    return crud.get_product(db, product_id)

@router.put("/{product_id}", response_model=schemas.Product)
def update_product(product_id: int, product: schemas.ProductUpdate, db: Session = Depends(get_db)):
    return crud.update_product(db, product_id, product)

@router.delete("/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db)):
    return crud.delete_product(db, product_id)

# ---------------- BULK IMPORT ----------------
@router.post("/import-csv/")
def import_products(file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_location = f"uploads/{file.filename}"

    os.makedirs("uploads", exist_ok=True)
    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return crud.bulk_import_products(db, file_location)

# ---------------- EXTRA FEATURES ----------------
@router.get("/search/", response_model=list[schemas.Product])
def search_products(
    q: Optional[str] = Query(None, description="Search by name, brand, or barcode"),
    db: Session = Depends(get_db)
):
    return crud.search_products(db, q)

@router.get("/low-stock/", response_model=list[schemas.Product])
def low_stock_products(
    threshold: int = Query(10, description="Stock threshold for alerts"),
    db: Session = Depends(get_db)
):
    return crud.get_low_stock_products(db, threshold)

@router.get("/expiry-alerts/", response_model=list[schemas.Product])
def expiry_alerts(
    days: int = Query(30, description="Products expiring within N days"),
    db: Session = Depends(get_db)
):
    return crud.get_expiry_alerts(db, days)


