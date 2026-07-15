from fastapi import APIRouter, HTTPException, Depends
<<<<<<< HEAD
from typing import List, Optional
import uuid
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.circuit_model import Experiment, ExperimentCreate
from app.models.database import Experiment as ExperimentDB, User as UserDB
from app.database import get_db
=======
from typing import List
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.database import Experiment as ExperimentDB, SimulationResult as SimulationResultDB, User
from app.config import settings
from app.database import get_db
from app.dependencies.auth import get_current_user
from app.schemas import Experiment, ExperimentCreate, ShareRequest
from app.services.circuit_export import generate_openqasm, generate_qiskit_code
from app.utils.auth import create_share_token, verify_share_token
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

router = APIRouter()

@router.get("/experiments", response_model=List[Experiment])
<<<<<<< HEAD
async def list_experiments(db: Session = Depends(get_db)):
    """List all experiments"""
    try:
        # For now, return all experiments (in production, filter by user_id from auth)
        experiments = db.query(ExperimentDB).all()
        result = []
        for exp in experiments:
            result.append(Experiment(
                id=exp.id,
                name=exp.name,
                description=exp.description,
                circuit=exp.circuit_json,
                created_at=exp.created_at.isoformat() if exp.created_at else None,
                updated_at=exp.updated_at.isoformat() if exp.updated_at else None
            ))
        return result
=======
async def list_experiments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """List experiments for the authenticated user."""
    try:
        experiments = (
            db.query(ExperimentDB)
            .filter(ExperimentDB.user_id == current_user.id)
            .order_by(ExperimentDB.updated_at.desc())
            .all()
        )
        return [_serialize_experiment(exp) for exp in experiments]
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/experiments/{experiment_id}", response_model=Experiment)
<<<<<<< HEAD
async def get_experiment(experiment_id: int, db: Session = Depends(get_db)):
    """Get a specific experiment"""
    try:
        experiment = db.query(ExperimentDB).filter(ExperimentDB.id == experiment_id).first()
        if not experiment:
            raise HTTPException(status_code=404, detail="Experiment not found")
        return Experiment(
            id=experiment.id,
            name=experiment.name,
            description=experiment.description,
            circuit=experiment.circuit_json,
            created_at=experiment.created_at.isoformat() if experiment.created_at else None,
            updated_at=experiment.updated_at.isoformat() if experiment.updated_at else None
        )
=======
async def get_experiment(
    experiment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get a specific experiment owned by the authenticated user."""
    try:
        experiment = _get_owned_experiment(db, experiment_id, current_user.id)
        if not experiment:
            raise HTTPException(status_code=404, detail="Experiment not found")
        return _serialize_experiment(experiment)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/experiments", response_model=Experiment)
<<<<<<< HEAD
async def create_experiment(experiment: ExperimentCreate, db: Session = Depends(get_db)):
    """Create a new experiment"""
    try:
        # Default user_id (in production, get from auth)
        user_id = 1
        
        new_exp = ExperimentDB(
            user_id=user_id,
            name=experiment.name,
            description=experiment.description,
            circuit_json=experiment.circuit,
=======
async def create_experiment(
    experiment: ExperimentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new experiment for the authenticated user."""
    try:
        new_exp = ExperimentDB(
            user_id=current_user.id,
            name=experiment.name,
            description=experiment.description,
            circuit_json=experiment.circuit,
            qasm_code=generate_openqasm(experiment.circuit.get("qubits", 1), experiment.circuit.get("gates", [])),
            qiskit_code=generate_qiskit_code(experiment.circuit.get("qubits", 1), experiment.circuit.get("gates", [])),
            tags=experiment.tags,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        )
        
        db.add(new_exp)
        db.commit()
        db.refresh(new_exp)
<<<<<<< HEAD
        
        return Experiment(
            id=new_exp.id,
            name=new_exp.name,
            description=new_exp.description,
            circuit=new_exp.circuit_json,
            created_at=new_exp.created_at.isoformat(),
            updated_at=new_exp.updated_at.isoformat()
        )
=======

        return _serialize_experiment(new_exp)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/experiments/{experiment_id}", response_model=Experiment)
<<<<<<< HEAD
async def update_experiment(experiment_id: int, experiment: ExperimentCreate, db: Session = Depends(get_db)):
    """Update an experiment"""
    try:
        exp = db.query(ExperimentDB).filter(ExperimentDB.id == experiment_id).first()
=======
async def update_experiment(
    experiment_id: int,
    experiment: ExperimentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Update an owned experiment."""
    try:
        exp = _get_owned_experiment(db, experiment_id, current_user.id)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        if not exp:
            raise HTTPException(status_code=404, detail="Experiment not found")
        
        exp.name = experiment.name
        exp.description = experiment.description
        exp.circuit_json = experiment.circuit
<<<<<<< HEAD
=======
        exp.qasm_code = generate_openqasm(experiment.circuit.get("qubits", 1), experiment.circuit.get("gates", []))
        exp.qiskit_code = generate_qiskit_code(experiment.circuit.get("qubits", 1), experiment.circuit.get("gates", []))
        exp.tags = experiment.tags
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        exp.updated_at = datetime.utcnow()
        
        db.commit()
        db.refresh(exp)
<<<<<<< HEAD
        
        return Experiment(
            id=exp.id,
            name=exp.name,
            description=exp.description,
            circuit=exp.circuit_json,
            created_at=exp.created_at.isoformat(),
            updated_at=exp.updated_at.isoformat()
        )
=======

        return _serialize_experiment(exp)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/experiments/{experiment_id}")
<<<<<<< HEAD
async def delete_experiment(experiment_id: int, db: Session = Depends(get_db)):
    """Delete an experiment"""
    try:
        exp = db.query(ExperimentDB).filter(ExperimentDB.id == experiment_id).first()
        if not exp:
            raise HTTPException(status_code=404, detail="Experiment not found")
        
=======
async def delete_experiment(
    experiment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Delete an owned experiment."""
    try:
        exp = _get_owned_experiment(db, experiment_id, current_user.id)
        if not exp:
            raise HTTPException(status_code=404, detail="Experiment not found")
        
        db.query(SimulationResultDB).filter(SimulationResultDB.experiment_id == exp.id).delete()
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        db.delete(exp)
        db.commit()
        
        return {"message": "Experiment deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
<<<<<<< HEAD
=======


@router.post("/experiments/{experiment_id}/duplicate", response_model=Experiment)
async def duplicate_experiment(
    experiment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    exp = _get_owned_experiment(db, experiment_id, current_user.id)
    if not exp:
        raise HTTPException(status_code=404, detail="Experiment not found")

    new_exp = ExperimentDB(
        user_id=current_user.id,
        name=f"{exp.name} (Copy)",
        description=exp.description,
        circuit_json=exp.circuit_json,
        tags=exp.tags,
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow(),
    )

    db.add(new_exp)
    db.commit()
    db.refresh(new_exp)

    return _serialize_experiment(new_exp)


@router.post("/experiments/{experiment_id}/share", response_model=Experiment)
async def share_experiment(
    experiment_id: int,
    share_request: ShareRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    exp = _get_owned_experiment(db, experiment_id, current_user.id)
    if not exp:
        raise HTTPException(status_code=404, detail="Experiment not found")

    exp.is_shared = share_request.is_shared
    exp.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(exp)

    return _serialize_experiment(exp)


@router.get("/shared/{share_token}", response_model=Experiment)
async def get_shared_experiment(share_token: str, db: Session = Depends(get_db)):
    resolved_id = verify_share_token(share_token)
    if resolved_id is None:
        raise HTTPException(status_code=404, detail="Shared experiment not found")

    exp = db.query(ExperimentDB).filter(
        ExperimentDB.id == resolved_id,
        ExperimentDB.is_shared == True  # noqa: E712
    ).first()

    if not exp:
        raise HTTPException(status_code=404, detail="Shared experiment not found")

    return _serialize_experiment(exp)


def _get_owned_experiment(db: Session, experiment_id: int, user_id: int):
    return db.query(ExperimentDB).filter(
        ExperimentDB.id == experiment_id,
        ExperimentDB.user_id == user_id,
    ).first()


def _serialize_experiment(exp: ExperimentDB):
    share_token = create_share_token(exp.id) if exp.is_shared else None
    share_url = (
        f"{settings.FRONTEND_URL.rstrip('/')}/?share={share_token}"
        if share_token
        else None
    )
    return Experiment(
        id=exp.id,
        name=exp.name,
        description=exp.description,
        circuit=exp.circuit_json,
        tags=exp.tags,
        is_shared=bool(exp.is_shared),
        share_token=share_token,
        share_url=share_url,
        qasm_code=exp.qasm_code,
        qiskit_code=exp.qiskit_code,
        last_simulation_result=exp.last_simulation_result,
        created_at=exp.created_at.isoformat() if exp.created_at else None,
        updated_at=exp.updated_at.isoformat() if exp.updated_at else None,
    )
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
