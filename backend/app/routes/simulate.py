from fastapi import APIRouter, HTTPException
from app.models.circuit_model import CircuitRequest
from app.services.qiskit_engine import QuantumSimulator
from app.config import settings

router = APIRouter()


@router.post("/simulate")
async def simulate_circuit(request: CircuitRequest):

    if request.qubits < 1 or request.qubits > settings.MAX_QUBITS:
        raise HTTPException(
            status_code=400,
            detail=f"Number of qubits must be between 1 and {settings.MAX_QUBITS}"
        )

    if len(request.gates) > settings.MAX_GATES:
        raise HTTPException(
            status_code=400,
            detail=f"Number of gates must not exceed {settings.MAX_GATES}"
        )

    if request.shots < 1 or request.shots > 100000:
        raise HTTPException(
            status_code=400,
            detail="Shots must be between 1 and 100000"
        )

    try:

        simulator = QuantumSimulator(
            shots=request.shots,
            use_noise=request.use_noise,
            noise_model_type=request.noise_model
        )

        gates_list = [gate.dict() for gate in request.gates]

        results = simulator.simulate(request.qubits, gates_list)

        print("SIMULATION RESULTS:", results)

        statevector = results.get("statevector", [])

        converted_statevector = []

        for amp in statevector:
            if isinstance(amp, list):
                converted_statevector.append({
                    "real": float(amp[0]),
                    "imag": float(amp[1])
                })
            else:
                converted_statevector.append({
                    "real": float(amp),
                    "imag": 0.0
                })

        return {
            "probabilities": results.get("probabilities", {}),
            "counts": results.get("counts", {}),
            "execution_time": results.get("execution_time", 0),
            "statevector": converted_statevector
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Simulation failed: {str(e)}"
        )


@router.post("/export-code")
async def export_code(circuit_data: dict, format: str = "qiskit"):

    if format not in ["qiskit", "openqasm"]:
        raise HTTPException(
            status_code=400,
            detail="Format must be 'qiskit' or 'openqasm'"
        )

    return {"code": "# Circuit code"}