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
    exp: Optional[datetime] = None


class Token(BaseModel):
    access_token: str
    refresh_token: Optional[str] = None
    token_type: str = "bearer"


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""

    try:
        return pwd_context.verify(plain_password[:72], hashed_password)
    except Exception as exc:
        print("Password verify error:", exc)
        return False


def get_password_hash(password: str) -> str:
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
