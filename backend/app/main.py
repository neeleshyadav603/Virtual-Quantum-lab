from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
<<<<<<< HEAD
=======

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
from app.database import init_db
from app.routes import simulate, experiments, auth
from app.config import settings

init_db()
# App lifecycle
@asynccontextmanager
async def lifespan(app: FastAPI):
<<<<<<< HEAD
    print("🚀 Virtual Quantum Lab Backend Started")
    yield
    print("🛑 Virtual Quantum Lab Backend Stopped")
=======
    print("Virtual Quantum Lab Backend Started")
    yield
    print("Virtual Quantum Lab Backend Stopped")
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758


# Create FastAPI app
app = FastAPI(
    title="Virtual Quantum Lab API",
    description="Cloud-Based Quantum Computing Simulation Platform",
<<<<<<< HEAD
    version="2.0.0",
=======
    version=settings.API_VERSION,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    lifespan=lifespan
)


# CORS middleware (Frontend connection fix)
app.add_middleware(
    CORSMiddleware,
<<<<<<< HEAD
    allow_origins=["*"],  # allow frontend localhost
=======
    allow_origins=settings.CORS_ORIGINS,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routes
app.include_router(auth.router)                 # /auth/*
app.include_router(simulate.router, prefix="/api")   # /api/*
app.include_router(experiments.router, prefix="/api") # /api/*


# Root route
@app.get("/")
async def root():
    return {
        "message": "Welcome to Virtual Quantum Lab API v2.0",
<<<<<<< HEAD
        "version": "2.0.0",
=======
        "version": settings.API_VERSION,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        "docs": "/docs",
        "features": [
            "Authentication",
            "Quantum Circuit Simulation",
            "Experiment Management"
        ]
    }


# Health check
@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "service": "Virtual Quantum Lab"
    }


# Run locally
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
<<<<<<< HEAD
        port=8000,
        reload=True
    )
=======
        port=settings.API_PORT,
        reload=True
    )
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
