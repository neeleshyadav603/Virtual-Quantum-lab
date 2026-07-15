<<<<<<< HEAD
"""
Pydantic schemas for request/response validation
"""
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# =====================
# Authentication Schemas
# =====================

class UserRegister(BaseModel):
    email: EmailStr
    username: str
    full_name: Optional[str] = None
    password: str
    
    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
=======
"""Pydantic schemas for request and response validation."""

from datetime import datetime
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)


class UserRegister(ORMModel):
    email: EmailStr
    username: str = Field(min_length=3, max_length=100)
    full_name: Optional[str] = Field(default=None, max_length=255)
    password: str = Field(min_length=8, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserResponse(ORMModel):
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    id: int
    email: str
    username: str
    full_name: Optional[str] = None
    is_active: bool
    created_at: datetime
<<<<<<< HEAD
    
    class Config:
        from_attributes = True
=======

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: Optional[str] = None
    token_type: str = "bearer"
    user: UserResponse

<<<<<<< HEAD
# =====================
# Experiment Schemas
# =====================

class ExperimentCreate(BaseModel):
    name: str
    description: Optional[str] = None
    circuit_json: dict
    tags: Optional[str] = None

class ExperimentUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    circuit_json: Optional[dict] = None
    tags: Optional[str] = None

class ExperimentResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    circuit_json: dict
    qasm_code: Optional[str] = None
    qiskit_code: Optional[str] = None
    last_simulation_result: Optional[dict] = None
    tags: Optional[str] = None
    is_shared: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class ExperimentListResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    tags: Optional[str] = None
    is_shared: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# =====================
# Simulation Schemas
# =====================

class GateSchema(BaseModel):
    gate: str
    target: int
    control: Optional[int] = None
    parameter: Optional[float] = None

class SimulationRequest(BaseModel):
=======

class GateSchema(BaseModel):
    id: Optional[str | int] = None
    gate: str
    target: int
    control: Optional[int] = None
    controls: List[int] = Field(default_factory=list)
    parameter: Optional[float] = None
    time_step: int = Field(default=0, alias="timeStep")

    @field_validator("gate")
    @classmethod
    def normalize_gate_name(cls, value: str) -> str:
        return value.strip().lower()

    @field_validator("controls")
    @classmethod
    def normalize_controls(cls, value: List[int]) -> List[int]:
        normalized: List[int] = []
        for control in value:
            if control not in normalized:
                normalized.append(int(control))
        return normalized

    @field_validator("time_step")
    @classmethod
    def validate_time_step(cls, value: int) -> int:
        if value < 0:
            raise ValueError("timeStep must be zero or greater")
        return value


class CircuitRequest(BaseModel):
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    qubits: int
    gates: List[GateSchema]
    shots: int = 1024
    use_noise: bool = False
<<<<<<< HEAD

class SimulationResponse(BaseModel):
    probabilities: dict
    statevector: Optional[list] = None
    counts: dict
    execution_time: float
    backend_used: str = "qasm_simulator"
=======
    noise_model: Optional[str] = None
    experiment_id: Optional[int] = None


class SimulationResult(BaseModel):
    probabilities: Dict[str, float]
    statevector: Optional[List[Dict[str, float]]] = None
    counts: Dict[str, int]
    execution_time: float
    evolution: List[Dict[str, Any]] = Field(default_factory=list)
    bloch: Optional[Dict[str, float]] = None
    backend_used: str
    noise_model: Optional[str] = None
    experiment_id: Optional[int] = None
    visualization_warning: Optional[str] = None


class Experiment(ORMModel):
    id: Optional[int] = None
    name: str
    description: Optional[str] = None
    circuit: Dict[str, Any]
    tags: Optional[str] = None
    is_shared: bool = False
    share_token: Optional[str] = None
    share_url: Optional[str] = None
    qasm_code: Optional[str] = None
    qiskit_code: Optional[str] = None
    last_simulation_result: Optional[Dict[str, Any]] = None
    created_at: Optional[str] = None
    updated_at: Optional[str] = None


class ExperimentCreate(BaseModel):
    name: str
    description: Optional[str] = None
    circuit: Dict[str, Any]
    tags: Optional[str] = None


class ShareRequest(BaseModel):
    is_shared: bool = True
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
