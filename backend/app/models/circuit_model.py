from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class Gate(BaseModel):
    """Gate representation"""
    gate: str  # h, x, y, z, s, t, rx, ry, rz, cx, cz, swap, measure
    target: int
    control: Optional[int] = None
    parameter: Optional[float] = None


class CircuitRequest(BaseModel):
    """Circuit simulation request"""
    qubits: int
    gates: List[Gate]
    shots: int = 1024
    use_noise: bool = False
    noise_model: Optional[str] = None


class SimulationResult(BaseModel):
    """Simulation result"""
    probabilities: Dict[str, float]
    statevector: Optional[List[Dict[str, float]]] = None
    counts: Dict[str, int]
    execution_time: float


class Experiment(BaseModel):
    """Experiment model"""
    id: Optional[str] = None
    name: str
    description: Optional[str] = None
    circuit: Dict[str, Any]
    created_at: Optional[str] = None
    updated_at: Optional[str] = None


class ExperimentCreate(BaseModel):
    """Create experiment"""
    name: str
    description: Optional[str] = None
    circuit: Dict[str, Any]