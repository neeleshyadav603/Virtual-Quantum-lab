import os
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

settings = Settings()
