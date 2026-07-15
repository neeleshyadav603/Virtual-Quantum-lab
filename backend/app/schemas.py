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
    id: int
    email: str
    username: str
    full_name: Optional[str] = None
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: Optional[str] = None
    token_type: str = "bearer"
    user: UserResponse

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
    qubits: int
    gates: List[GateSchema]
    shots: int = 1024
    use_noise: bool = False

class SimulationResponse(BaseModel):
    probabilities: dict
    statevector: Optional[list] = None
    counts: dict
    execution_time: float
    backend_used: str = "qasm_simulator"
