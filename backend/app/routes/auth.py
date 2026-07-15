<<<<<<< HEAD
"""
Authentication routes - register, login, logout
"""

from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from datetime import timedelta

from app.database import get_db
from app.models.database import User
from app.schemas import UserRegister, UserLogin, TokenResponse, UserResponse
from app.utils.auth import (
    get_password_hash,
    verify_password,
    create_access_token,
    create_refresh_token,
    verify_token,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials


router = APIRouter(prefix="/auth", tags=["authentication"])

security = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User:
    """Get current authenticated user from JWT token"""

    token = credentials.credentials
    payload = verify_token(token)

    if payload is None:
        raise HTTPException(status_code=401, detail="Invalid token")

    email = payload.get("sub")

    if email is None:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = db.query(User).filter(User.email == email).first()

    if user is None:
        raise HTTPException(status_code=401, detail="User not found")

    return user
=======
"""Authentication routes."""

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.database import User
from app.schemas import TokenResponse, UserLogin, UserRegister, UserResponse
from app.utils.auth import (
    create_access_token,
    create_refresh_token,
    get_password_hash,
    verify_password,
    verify_token,
)

router = APIRouter(prefix="/auth", tags=["authentication"])
security = HTTPBearer(auto_error=False)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758


@router.post("/register", response_model=TokenResponse)
async def register(user_data: UserRegister, db: Session = Depends(get_db)):
    """Register a new user"""

    existing_user = db.query(User).filter(
        (User.email == user_data.email) |
        (User.username == user_data.username)
    ).first()

    if existing_user:
<<<<<<< HEAD
        raise HTTPException(status_code=400, detail="Email or username already registered")
=======
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email or username already registered",
        )
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    hashed_password = get_password_hash(user_data.password)

    new_user = User(
        email=user_data.email,
        username=user_data.username,
        full_name=user_data.full_name,
        hashed_password=hashed_password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

<<<<<<< HEAD
    access_token = create_access_token(data={"sub": new_user.email})
    refresh_token = create_refresh_token(data={"sub": new_user.email})
=======
    token_payload = {"sub": str(new_user.id), "email": new_user.email}
    access_token = create_access_token(data=token_payload)
    refresh_token = create_refresh_token(data=token_payload)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=UserResponse.model_validate(new_user)
    )


@router.post("/login", response_model=TokenResponse)
async def login(credentials: UserLogin, db: Session = Depends(get_db)):
    """Login user with email and password"""

    user = db.query(User).filter(User.email == credentials.email).first()

    if not user or not verify_password(credentials.password, user.hashed_password):
<<<<<<< HEAD
        raise HTTPException(status_code=401, detail="Invalid email or password")

    if not user.is_active:
        raise HTTPException(status_code=403, detail="User account is inactive")

    access_token = create_access_token(data={"sub": user.email})
    refresh_token = create_refresh_token(data={"sub": user.email})
=======
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is inactive",
        )

    token_payload = {"sub": str(user.id), "email": user.email}
    access_token = create_access_token(data=token_payload)
    refresh_token = create_refresh_token(data=token_payload)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=UserResponse.model_validate(user)
    )


@router.get("/me", response_model=UserResponse)
async def get_current_user_profile(current_user: User = Depends(get_current_user)):
    """Get current user profile"""
    return UserResponse.model_validate(current_user)


@router.post("/refresh")
async def refresh_token(
<<<<<<< HEAD
    credentials: HTTPAuthorizationCredentials = Depends(security),
=======
    credentials: HTTPAuthorizationCredentials | None = Depends(security),
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    db: Session = Depends(get_db)
):
    """Refresh access token using refresh token"""

<<<<<<< HEAD
=======
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token required",
        )

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    token = credentials.credentials
    payload = verify_token(token)

    if payload is None or payload.get("type") != "refresh":
<<<<<<< HEAD
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    email = payload.get("sub")

    user = db.query(User).filter(User.email == email).first()

    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    access_token = create_access_token(data={"sub": user.email})
    refresh_token = create_refresh_token(data={"sub": user.email})
=======
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token",
        )

    try:
        user_id = int(payload.get("sub"))
    except (TypeError, ValueError) as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token subject",
        ) from exc

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )

    token_payload = {"sub": str(user.id), "email": user.email}
    access_token = create_access_token(data=token_payload)
    refresh_token = create_refresh_token(data=token_payload)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=UserResponse.model_validate(user)
    )


@router.post("/logout")
async def logout(current_user: User = Depends(get_current_user)):
    """Logout user"""
<<<<<<< HEAD
    return {"message": "Logged out successfully"}
=======
    return {"message": "Logged out successfully"}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
