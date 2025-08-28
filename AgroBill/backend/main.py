# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import products
import models, database
from sqlalchemy.exc import SQLAlchemyError
from fastapi.responses import JSONResponse
from fastapi.requests import Request



# ✅ Create DB tables (only once at startup)
models.Base.metadata.create_all(bind=database.engine)

# ✅ Initialize FastAPI
app = FastAPI(
    title="AgroBill Backend",
    description="🚀 AgroBill - Professional Agricultural Billing & Inventory Backend",
    version="1.0.0"
)

# ✅ CORS Middleware (so frontend like React can connect)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ⚠️ In production, replace with your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Global Exception Handler (clean error messages)
@app.exception_handler(SQLAlchemyError)
async def db_exception_handler(request: Request, exc: SQLAlchemyError):
    return JSONResponse(
        status_code=500,
        content={"detail": "A database error occurred. Please try again later."},
    )

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": "An unexpected error occurred. Please contact support."},
    )

# ✅ Root Route
@app.get("/")
def root():
    return {
        "message": "🚀 AgroBill Backend is running with CRUD!",
        "docs": "/docs",
        "redoc": "/redoc"
    }

# ✅ Include Routers
app.include_router(products.router, prefix="/products", tags=["Products"])
