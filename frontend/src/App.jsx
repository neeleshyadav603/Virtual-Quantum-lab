import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import GateToolbar from './components/GateToolbar';
import CircuitEditor from './components/CircuitEditor';
import CodeEditor from './components/CodeEditor';
import AuthModal from './components/AuthModal';
import ResultsPanel from './components/ResultsPanel';
import { useGateAnimation } from './hooks/useGateAnimation';
import { simulateCircuit } from './services/authService';

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [numQubits, setNumQubits] = useState(1);
  const [gates, setGates] = useState([]);
  const [simulationResults, setSimulationResults] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedTimeStep, setSelectedTimeStep] = useState(0);
  const [numShots, setNumShots] = useState(1024);
  const [useNoise, setUseNoise] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const { executingGateIds, currentTimeStep } = useGateAnimation(gates, isSimulating);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleAuthSuccess = (response) => {
    setIsAuthenticated(true);
    setUser(response.user);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  const handleAddGate = (gate, qubit, timeStep) => {

    const newGate = {
      id: Date.now(),
      gate: gate.name,
      target: qubit,
      control: gate.controlled ? null : undefined,
      timeStep,
      parameter: gate.parameterized ? Math.PI / 4 : null
    };

    setGates([...gates, newGate]);
  };

  const handleRemoveGate = (gateId) => {
    setGates(gates.filter(g => g.id !== gateId));
  };

  const handleParameterChange = (gateId, parameter) => {

    setGates(
      gates.map(g =>
        g.id === gateId ? { ...g, parameter } : g
      )
    );
  };

  const handleClearCircuit = () => {
    setGates([]);
    setSimulationResults(null);
  };

  const handleNumQubitsChange = (num) => {
    setNumQubits(num);
    setGates([]);
  };

  const handleSaveCircuit = () => {
    console.log('Save circuit:', { gates, numQubits });
  };

  const handleLoadCircuitData = (circuitData) => {
    setNumQubits(circuitData.numQubits);
    setGates(circuitData.gates || []);
    setSimulationResults(null);
  };

  const handleLoadCircuit = () => {
    console.log('Load circuit from file');
  };

  const handleRunSimulation = async () => {

    setIsSimulating(true);

    try {

      const circuitData = {
        qubits: numQubits,
        gates: gates,
        shots: numShots,
        use_noise: useNoise
      };

      const results = await simulateCircuit(circuitData);

      setSimulationResults(results);
      setShowResults(true);

    } catch (error) {

      console.error('Simulation failed:', error);
      alert('Simulation failed');

    } finally {

      setIsSimulating(false);

    }
  };

  if (!isAuthenticated) {
    return <AuthModal onAuthSuccess={handleAuthSuccess} />;
  }

  return (

    <div className="flex flex-col h-screen bg-dark-300 text-white font-sans">

      <Header
        user={user}
        onLogout={handleLogout}
        onSave={handleSaveCircuit}
        onLoad={handleLoadCircuit}
        onRun={handleRunSimulation}
        onLoadCircuit={handleLoadCircuitData}
        numQubits={numQubits}
        gates={gates}
        circuitName="My Quantum Circuit"
      />

      <div className="flex flex-1 overflow-hidden gap-4 p-4">

        <GateToolbar onGateSelect={handleAddGate} />

        <CircuitEditor
          numQubits={numQubits}
          gates={gates}
          onAddGate={handleAddGate}
          onRemoveGate={handleRemoveGate}
          onParameterChange={handleParameterChange}
          onNumQubitsChange={handleNumQubitsChange}
          executingGateIds={executingGateIds}
          currentExecutionStep={currentTimeStep}
          selectedTimeStep={selectedTimeStep}
          onTimeStepSelect={setSelectedTimeStep}
        />

        <CodeEditor
          numQubits={numQubits}
          gates={gates}
          onNumQubitsChange={handleNumQubitsChange}
        />

      </div>

      {showResults && simulationResults && (

        <ResultsPanel
          results={simulationResults}
          onClose={() => setShowResults(false)}
        />

      )}

    </div>

  );
}

export default App;