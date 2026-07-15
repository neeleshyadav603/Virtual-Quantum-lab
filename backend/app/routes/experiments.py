from fastapi import APIRouter, HTTPException, Depends
from typing import List, Optional
import uuid
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.circuit_model import Experiment, ExperimentCreate
from app.models.database import Experiment as ExperimentDB, User as UserDB
from app.database import get_db

router = APIRouter()

@router.get("/experiments", response_model=List[Experiment])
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
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/experiments/{experiment_id}", response_model=Experiment)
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
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/experiments", response_model=Experiment)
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
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow()
        )
        
        db.add(new_exp)
        db.commit()
        db.refresh(new_exp)
        
        return Experiment(
            id=new_exp.id,
            name=new_exp.name,
            description=new_exp.description,
            circuit=new_exp.circuit_json,
            created_at=new_exp.created_at.isoformat(),
            updated_at=new_exp.updated_at.isoformat()
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/experiments/{experiment_id}", response_model=Experiment)
async def update_experiment(experiment_id: int, experiment: ExperimentCreate, db: Session = Depends(get_db)):
    """Update an experiment"""
    try:
        exp = db.query(ExperimentDB).filter(ExperimentDB.id == experiment_id).first()
        if not exp:
            raise HTTPException(status_code=404, detail="Experiment not found")
        
        exp.name = experiment.name
        exp.description = experiment.description
        exp.circuit_json = experiment.circuit
        exp.updated_at = datetime.utcnow()
        
        db.commit()
        db.refresh(exp)
        
        return Experiment(
            id=exp.id,
            name=exp.name,
            description=exp.description,
            circuit=exp.circuit_json,
            created_at=exp.created_at.isoformat(),
            updated_at=exp.updated_at.isoformat()
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/experiments/{experiment_id}")
async def delete_experiment(experiment_id: int, db: Session = Depends(get_db)):
    """Delete an experiment"""
    try:
        exp = db.query(ExperimentDB).filter(ExperimentDB.id == experiment_id).first()
        if not exp:
            raise HTTPException(status_code=404, detail="Experiment not found")
        
        db.delete(exp)
        db.commit()
        
        return {"message": "Experiment deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
