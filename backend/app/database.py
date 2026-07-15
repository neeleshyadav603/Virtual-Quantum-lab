<<<<<<< HEAD
"""
Database connection and session management
"""
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import os
from app.models.database import Base

# Database URL
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./quantum_lab.db")

# Create engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
)

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    """Dependency for getting database session"""
=======
"""Database connection and session management."""

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.config import settings
from app.models.database import Base


engine = create_engine(
    settings.DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in settings.DATABASE_URL else {},
    pool_pre_ping=True,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    """Dependency for getting a database session."""
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

<<<<<<< HEAD
def init_db():
    """Initialize database tables"""
=======

def init_db():
    """Initialize database tables."""
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    Base.metadata.create_all(bind=engine)
