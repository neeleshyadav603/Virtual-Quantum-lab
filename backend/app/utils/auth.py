<<<<<<< HEAD
"""
Authentication utilities for JWT and password handling
"""

from datetime import datetime, timedelta
from typing import Optional
from passlib.context import CryptContext
from jose import JWTError, jwt
from pydantic import BaseModel

# =========================
# Security settings
# =========================

SECRET_KEY = "your-secret-key-change-this-in-production"
ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 30
REFRESH_TOKEN_EXPIRE_DAYS = 7


# =========================
# Password hashing config
# =========================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto",
    bcrypt__rounds=12
)


# =========================
# Token Models
# =========================

class TokenData(BaseModel):
    email: Optional[str] = None
=======
"""Authentication and token helpers."""

from datetime import datetime, timedelta
from typing import Optional

from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel

from app.config import settings

ACCESS_TOKEN_EXPIRE_MINUTES = settings.ACCESS_TOKEN_EXPIRE_MINUTES
REFRESH_TOKEN_EXPIRE_DAYS = settings.REFRESH_TOKEN_EXPIRE_DAYS

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class TokenData(BaseModel):
    user_id: Optional[int] = None
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    exp: Optional[datetime] = None


class Token(BaseModel):
    access_token: str
    refresh_token: Optional[str] = None
    token_type: str = "bearer"


<<<<<<< HEAD
# =========================
# Password Functions
# =========================

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify password against hash
    """
    try:
        plain_password = plain_password[:72]  # bcrypt limit
        return pwd_context.verify(plain_password, hashed_password)
    except Exception:
=======
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""

    try:
        return pwd_context.verify(plain_password[:72], hashed_password)
    except Exception as exc:
        print("Password verify error:", exc)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        return False


def get_password_hash(password: str) -> str:
<<<<<<< HEAD
    """
    Generate password hash
    """
    password = password[:72]  # bcrypt limit
    return pwd_context.hash(password)


# =========================
# JWT Token Functions
# =========================

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    Create JWT access token
    """
    to_encode = data.copy()

    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    to_encode.update({"exp": expire})

    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

    return encoded_jwt


def create_refresh_token(data: dict) -> str:
    """
    Create refresh token
    """
    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)

    to_encode.update({
        "exp": expire,
        "type": "refresh"
    })

    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

    return encoded_jwt


def verify_token(token: str) -> Optional[dict]:
    """
    Decode and verify JWT token
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        return None
    
=======
    """Generate a password hash."""

    return pwd_context.hash(password[:72])


def _create_token(data: dict, token_type: str, expires_delta: timedelta) -> str:
    payload = data.copy()
    payload.update({"exp": datetime.utcnow() + expires_delta, "type": token_type})
    return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.JWT_ALGORITHM)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create a JWT access token."""

    ttl = expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    return _create_token(data, "access", ttl)


def create_refresh_token(data: dict) -> str:
    """Create a JWT refresh token."""

    return _create_token(data, "refresh", timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS))


def create_share_token(experiment_id: int) -> str:
    """Create a signed share token for public circuit access."""

    return _create_token(
        {"sub": str(experiment_id)},
        "share",
        timedelta(days=settings.SHARE_TOKEN_EXPIRE_DAYS),
    )


def verify_token(token: str) -> Optional[dict]:
    """Decode and verify a JWT token."""

    try:
        return jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.JWT_ALGORITHM],
        )
    except JWTError as exc:
        print("JWT verify error:", exc)
        return None


def verify_share_token(token: str) -> Optional[int]:
    """Resolve a share token to an experiment id."""

    payload = verify_token(token)
    if payload is None or payload.get("type") != "share":
        return None

    try:
        return int(payload["sub"])
    except (KeyError, TypeError, ValueError):
        return None
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
