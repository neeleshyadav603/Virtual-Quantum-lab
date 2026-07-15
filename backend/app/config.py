import os
<<<<<<< HEAD
from typing import Optional

class Settings:
    """Application settings"""
    
    # API Settings
    API_TITLE = "Virtual Quantum Lab"
    API_VERSION = "1.0.0"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./quantum_lab.db")
    
    # Simulation Settings
    DEFAULT_SHOTS: int = 1024
    MAX_QUBITS: int = 20
    MAX_GATES: int = 100
    
    # Quantum Settings
    SIMULATOR_METHOD: str = "qasm_simulator"  # or "statevector_simulator"
    OPTIMIZATION_LEVEL: int = 2
    
    # Noise Model
    USE_NOISE_MODEL: bool = False
    NOISE_MODEL_TYPE: str = "depolarizing"  # depolarizing, thermal_relaxation, etc.
=======
from typing import List

from dotenv import load_dotenv

load_dotenv()


def _bool_env(name: str, default: bool = False) -> bool:
    return os.getenv(name, str(default)).lower() in {"1", "true", "yes", "on"}


def _int_env(name: str, default: int) -> int:
    try:
        return int(os.getenv(name, default))
    except (TypeError, ValueError):
        return default


def _float_env(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, default))
    except (TypeError, ValueError):
        return default


def _csv_env(name: str, default: str) -> List[str]:
    return [item.strip() for item in os.getenv(name, default).split(",") if item.strip()]


def _secret_key() -> str:
    configured_secret = os.getenv("SECRET_KEY", "").strip()
    if configured_secret:
        return configured_secret

    raise RuntimeError(
        "SECRET_KEY environment variable is required. "
        "Set a persistent value so sessions and share tokens remain valid after restart."
    )


class Settings:
    """Runtime settings loaded from environment variables."""

    API_TITLE = "Virtual Quantum Lab"
    API_VERSION = "2.2.0"
    DEBUG: bool = _bool_env("DEBUG", True)

    API_HOST: str = os.getenv("API_HOST", "0.0.0.0")
    API_PORT: int = _int_env("API_PORT", 8000)
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:3000")

    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./quantum_lab.db")

    SECRET_KEY: str = _secret_key()
    JWT_ALGORITHM: str = os.getenv("JWT_ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = _int_env("ACCESS_TOKEN_EXPIRE_MINUTES", 30)
    REFRESH_TOKEN_EXPIRE_DAYS: int = _int_env("REFRESH_TOKEN_EXPIRE_DAYS", 7)
    SHARE_TOKEN_EXPIRE_DAYS: int = _int_env("SHARE_TOKEN_EXPIRE_DAYS", 30)

    CORS_ORIGINS: List[str] = _csv_env(
        "CORS_ORIGINS",
        f"{FRONTEND_URL},http://127.0.0.1:3000",
    )

    DEFAULT_SHOTS: int = _int_env("DEFAULT_SHOTS", 1024)
    MAX_QUBITS: int = _int_env("MAX_QUBITS", 20)
    MAX_GATES: int = _int_env("MAX_GATES", 100)
    MAX_STATEVECTOR_QUBITS: int = _int_env("MAX_STATEVECTOR_QUBITS", 8)

    SIMULATOR_METHOD: str = os.getenv("SIMULATOR_METHOD", "automatic")
    OPTIMIZATION_LEVEL: int = _int_env("OPTIMIZATION_LEVEL", 1)

    USE_NOISE_MODEL: bool = _bool_env("USE_NOISE_MODEL", False)
    NOISE_MODEL_TYPE: str = os.getenv("NOISE_MODEL_TYPE", "depolarizing")
    NOISE_PROBABILITY: float = _float_env("NOISE_PROBABILITY", 0.01)

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

settings = Settings()
