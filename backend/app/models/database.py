"""
Database models for Virtual Quantum Lab
"""
from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, JSON, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()

class User(Base):
    """User model"""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    username = Column(String(100), unique=True, index=True, nullable=False)
    full_name = Column(String(255))
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    experiments = relationship("Experiment", back_populates="owner", cascade="all, delete-orphan")
    
    def __repr__(self):
        return f"<User {self.username}>"


class Experiment(Base):
    """Experiment model for saving circuits"""
    __tablename__ = "experiments"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False)
    description = Column(Text)
    circuit_json = Column(JSON, nullable=False)  # Store entire circuit structure
    qasm_code = Column(Text)  # Generated OpenQASM code
    qiskit_code = Column(Text)  # Generated Qiskit code
    last_simulation_result = Column(JSON)  # Latest simulation results
    tags = Column(String(500))  # Comma-separated tags
    is_shared = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    owner = relationship("User", back_populates="experiments")
    
    def __repr__(self):
        return f"<Experiment {self.name}>"


class SimulationResult(Base):
    """Store simulation results history"""
    __tablename__ = "simulation_results"
    
    id = Column(Integer, primary_key=True, index=True)
    experiment_id = Column(Integer, ForeignKey("experiments.id"), nullable=False)
    probabilities = Column(JSON)
    statevector = Column(JSON)
    counts = Column(JSON)
    execution_time = Column(String(50))
    shots = Column(Integer)
    backend_used = Column(String(100))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f"<SimulationResult {self.experiment_id}>"
