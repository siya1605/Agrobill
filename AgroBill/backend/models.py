# backend/models.py
from sqlalchemy import Column, Integer, String, Float, Date, DateTime, func
from database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    category = Column(String, nullable=True)
    brand = Column(String, nullable=True)
    barcode = Column(String, unique=True, index=True, nullable=True)
    unit_price = Column(Float, default=0.0)
    stock_qty = Column(Integer, default=0)
    expiry_date = Column(Date, nullable=True)
    last_updated = Column(DateTime, server_default=func.now(), onupdate=func.now())
