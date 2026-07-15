<<<<<<< HEAD
from fastapi import APIRouter, HTTPException
from app.models.circuit_model import CircuitRequest
from app.services.qiskit_engine import QuantumSimulator
from app.config import settings
=======
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models.database import Experiment as ExperimentDB
from app.models.database import SimulationResult as SimulationResultDB
from app.models.database import User
from app.dependencies.auth import get_current_user
from app.schemas import CircuitRequest
from app.services.circuit_export import generate_openqasm, generate_qiskit_code
from app.services.qiskit_engine import QuantumSimulator
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

router = APIRouter()


@router.post("/simulate")
<<<<<<< HEAD
async def simulate_circuit(request: CircuitRequest):

=======
async def simulate_circuit(
    request: CircuitRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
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
<<<<<<< HEAD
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
=======
        raise HTTPException(status_code=400, detail="Shots must be between 1 and 100000")

    gates_list = [gate.model_dump(by_alias=True) for gate in request.gates]

    try:
        simulator = QuantumSimulator(
            shots=request.shots,
            use_noise=request.use_noise,
            noise_model_type=request.noise_model,
        )
        results = simulator.simulate(request.qubits, gates_list)
        experiment = _get_or_create_experiment(db, current_user, request, gates_list, results)
        _save_simulation_result(db, experiment, request, results)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

        return {
            "probabilities": results.get("probabilities", {}),
            "counts": results.get("counts", {}),
            "execution_time": results.get("execution_time", 0),
<<<<<<< HEAD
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
=======
            "statevector": results.get("statevector", []),
            "bloch": results.get("bloch"),
            "evolution": results.get("evolution", []),
            "backend_used": results.get("backend_used", "aer_simulator"),
            "noise_model": results.get("noise_model"),
            "visualization_warning": results.get("visualization_warning"),
            "experiment_id": experiment.id,
        }

    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Simulation failed: {str(e)}")


@router.get("/simulation-history")
async def simulation_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    rows = (
        db.query(SimulationResultDB, ExperimentDB)
        .join(ExperimentDB, SimulationResultDB.experiment_id == ExperimentDB.id)
        .filter(ExperimentDB.user_id == current_user.id)
        .order_by(SimulationResultDB.created_at.desc())
        .limit(50)
        .all()
    )

    return [
        {
            "id": result.id,
            "experiment_id": experiment.id,
            "experiment_name": experiment.name,
            "counts": result.counts,
            "probabilities": result.probabilities,
            "statevector": result.statevector,
            "execution_time": result.execution_time,
            "shots": result.shots,
            "backend_used": result.backend_used,
            "created_at": result.created_at.isoformat() if result.created_at else None,
        }
        for result, experiment in rows
    ]


@router.post("/export-code")
async def export_code(
    circuit_data: dict,
    format: str = "qiskit",
    _current_user: User = Depends(get_current_user),
):
    circuit = circuit_data.get("circuit", circuit_data)
    num_qubits = int(circuit.get("qubits", circuit.get("numQubits", 1)))
    gates = circuit.get("gates", [])

    if format == "qiskit":
        return {"code": generate_qiskit_code(num_qubits, gates)}
    if format in {"openqasm", "qasm"}:
        return {"code": generate_openqasm(num_qubits, gates)}

    raise HTTPException(status_code=400, detail="Format must be 'qiskit' or 'openqasm'")


def _get_or_create_experiment(db: Session, current_user: User, request: CircuitRequest, gates_list, results):
    if request.experiment_id:
        experiment = (
            db.query(ExperimentDB)
            .filter(ExperimentDB.id == request.experiment_id, ExperimentDB.user_id == current_user.id)
            .first()
        )
        if not experiment:
            raise HTTPException(status_code=404, detail="Experiment not found")
    else:
        experiment = ExperimentDB(
            user_id=current_user.id,
            name=f"Simulation {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S')}",
            description="Auto-saved simulation run",
            circuit_json={"qubits": request.qubits, "gates": gates_list},
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow(),
        )
        db.add(experiment)
        db.flush()

    experiment.circuit_json = {"qubits": request.qubits, "gates": gates_list}
    experiment.qasm_code = generate_openqasm(request.qubits, gates_list)
    experiment.qiskit_code = generate_qiskit_code(request.qubits, gates_list)
    experiment.last_simulation_result = {
        "probabilities": results.get("probabilities", {}),
        "counts": results.get("counts", {}),
        "statevector": results.get("statevector", []),
        "execution_time": results.get("execution_time", 0),
        "noise_model": results.get("noise_model"),
    }
    experiment.updated_at = datetime.utcnow()

    return experiment


def _save_simulation_result(db: Session, experiment: ExperimentDB, request: CircuitRequest, results):
    simulation_result = SimulationResultDB(
        experiment_id=experiment.id,
        probabilities=results.get("probabilities", {}),
        statevector=results.get("statevector", []),
        counts=results.get("counts", {}),
        execution_time=str(results.get("execution_time", 0)),
        shots=request.shots,
        backend_used=results.get("backend_used", "aer_simulator"),
        created_at=datetime.utcnow(),
    )

    db.add(simulation_result)
    db.commit()
    db.refresh(experiment)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
