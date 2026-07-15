<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
=======
import React, { Suspense, lazy, useEffect, useState } from 'react';
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
import Header from './components/Header';
import GateToolbar from './components/GateToolbar';
import CircuitEditor from './components/CircuitEditor';
import CodeEditor from './components/CodeEditor';
import AuthModal from './components/AuthModal';
<<<<<<< HEAD
import ResultsPanel from './components/ResultsPanel';
import { useGateAnimation } from './hooks/useGateAnimation';
import { simulateCircuit } from './services/authService';

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [numQubits, setNumQubits] = useState(1);
  const [gates, setGates] = useState([]);
=======
import { useGateAnimation } from './hooks/useGateAnimation';
import { getCurrentUser, getSharedExperiment, simulateCircuit } from './services/api';
import { createGateInstance } from './services/circuitUtils';
import { clearAuthSession, hasStoredSession, storeAuthSession } from './services/session';

const ResultsPanel = lazy(() => import('./components/ResultsPanel'));

function App() {
  const [sessionReady, setSessionReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isPublicShareView, setIsPublicShareView] = useState(false);
  const [user, setUser] = useState(null);
  const [numQubits, setNumQubits] = useState(1);
  const [gates, setGates] = useState([]);
  const [selectedGateTemplate, setSelectedGateTemplate] = useState(null);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  const [simulationResults, setSimulationResults] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedTimeStep, setSelectedTimeStep] = useState(0);
  const [numShots, setNumShots] = useState(1024);
  const [useNoise, setUseNoise] = useState(false);
<<<<<<< HEAD
  const [showResults, setShowResults] = useState(false);

  const { executingGateIds, currentTimeStep } = useGateAnimation(gates, isSimulating);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
=======
  const [noiseModel, setNoiseModel] = useState('depolarizing');
  const [showResults, setShowResults] = useState(false);
  const [currentExperimentId, setCurrentExperimentId] = useState(null);
  const [currentCircuitName, setCurrentCircuitName] = useState('My Quantum Circuit');
  const [selectedSimulationStep, setSelectedSimulationStep] = useState(0);

  const { executingGateIds, currentTimeStep } = useGateAnimation(gates, isSimulating);
  const activeEvolutionStep = showResults ? simulationResults?.evolution?.[selectedSimulationStep] : null;
  const syncedExecutingGateIds = activeEvolutionStep?.gate_id ? new Set([activeEvolutionStep.gate_id]) : executingGateIds;
  const syncedExecutionStep = activeEvolutionStep?.layer >= 0 ? activeEvolutionStep.layer : currentTimeStep;

  const handleLoadCircuitData = (experimentOrCircuit, options = {}) => {
    const { preserveExperimentId = true, sharedView = false } = options;
    const circuitData = experimentOrCircuit.circuit || experimentOrCircuit;
    setNumQubits(circuitData.qubits || circuitData.numQubits || 1);
    setGates(circuitData.gates || []);
    setCurrentExperimentId(
      preserveExperimentId ? (experimentOrCircuit.id || experimentOrCircuit.experimentId || null) : null
    );
    setCurrentCircuitName(experimentOrCircuit.name || 'Loaded Circuit');
    setSimulationResults(null);
    setShowResults(false);
    setSelectedTimeStep(0);
    setSelectedGateTemplate(null);
    setIsPublicShareView(sharedView);
  };

  useEffect(() => {
    if (!simulationResults?.evolution?.length) {
      setSelectedSimulationStep(0);
      return;
    }

    setSelectedSimulationStep(Math.max(simulationResults.evolution.length - 1, 0));
  }, [simulationResults]);

  useEffect(() => {
    if (!showResults || !activeEvolutionStep) {
      return;
    }

    setSelectedTimeStep(activeEvolutionStep.layer >= 0 ? activeEvolutionStep.layer : 0);
  }, [activeEvolutionStep, showResults]);

  useEffect(() => {
    const bootstrapSession = async () => {
      const shareToken = new URLSearchParams(window.location.search).get('share');
      let authenticated = false;

      try {
        if (hasStoredSession()) {
          const profile = await getCurrentUser();
          setIsAuthenticated(true);
          setUser(profile);
          storeAuthSession({ user: profile });
          authenticated = true;
        }
      } catch (error) {
        clearAuthSession();
      }

      try {
        if (shareToken) {
          const shared = await getSharedExperiment(shareToken);
          handleLoadCircuitData(shared, {
            preserveExperimentId: false,
            sharedView: !authenticated,
          });
        }
      } catch (error) {
        console.error('Failed to load shared circuit:', error);
      } finally {
        setSessionReady(true);
      }
    };

    bootstrapSession();
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  }, []);

  const handleAuthSuccess = (response) => {
    setIsAuthenticated(true);
    setUser(response.user);
<<<<<<< HEAD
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
=======
    setIsPublicShareView(false);
  };

  const handleLogout = () => {
    const shareToken = new URLSearchParams(window.location.search).get('share');
    clearAuthSession();
    setIsAuthenticated(false);
    setUser(null);
    setCurrentExperimentId(null);
    setShowResults(false);
    setIsPublicShareView(Boolean(shareToken) && gates.length > 0);
  };

  const handleAddGate = (gate, qubit, timeStep, options = {}) => {
    const controls = options.controls || (options.control !== undefined && options.control !== null ? [options.control] : []);
    const newGate = createGateInstance(gate, {
      target: qubit,
      timeStep,
      controls,
      parameter: options.parameter ?? null,
    });

    setGates((currentGates) => {
      const nextGates = options.replaceQubits
        ? currentGates.filter((existingGate) => {
          const existingControls = existingGate.controls?.length
            ? existingGate.controls
            : existingGate.control !== undefined && existingGate.control !== null
              ? [existingGate.control]
              : [];
          const occupied = [existingGate.target, ...existingControls];

          return existingGate.timeStep !== timeStep ||
            !occupied.some((qubitIndex) => options.replaceQubits.includes(qubitIndex));
        })
        : currentGates;

      return [...nextGates, newGate];
    });
  };

  const handleRemoveGate = (gateId) => {
    setGates((currentGates) => currentGates.filter((gate) => gate.id !== gateId));
  };

  const handleParameterChange = (gateId, parameter) => {
    setGates((currentGates) =>
      currentGates.map((gate) => (gate.id === gateId ? { ...gate, parameter } : gate))
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    );
  };

  const handleClearCircuit = () => {
    setGates([]);
    setSimulationResults(null);
<<<<<<< HEAD
=======
    setCurrentExperimentId(null);
    setSelectedGateTemplate(null);
    setShowResults(false);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  };

  const handleNumQubitsChange = (num) => {
    setNumQubits(num);
<<<<<<< HEAD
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
=======
    setGates((currentGates) => currentGates.filter((gate) => {
      const occupied = [
        gate.target,
        ...(gate.controls?.length
          ? gate.controls
          : gate.control !== null && gate.control !== undefined
            ? [gate.control]
            : []),
      ];
      return occupied.every((qubit) => qubit < num);
    }));
    setCurrentExperimentId(null);
    setSimulationResults(null);
  };

  const handleRunSimulation = async () => {
    return runSimulationForCircuit({
      qubits: numQubits,
      nextGates: gates,
      experimentId: currentExperimentId,
    });
  };

  const runSimulationForCircuit = async ({ qubits, nextGates, experimentId = null }) => {
    if (!isAuthenticated) {
      alert('Sign in to simulate or save this shared circuit.');
      return;
    }
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    setIsSimulating(true);

    try {
<<<<<<< HEAD

      const circuitData = {
        qubits: numQubits,
        gates: gates,
        shots: numShots,
        use_noise: useNoise
=======
      const circuitData = {
        qubits,
        gates: nextGates,
        shots: numShots,
        use_noise: useNoise,
        noise_model: useNoise ? noiseModel : null,
        experiment_id: experimentId,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      };

      const results = await simulateCircuit(circuitData);

      setSimulationResults(results);
<<<<<<< HEAD
      setShowResults(true);

    } catch (error) {

      console.error('Simulation failed:', error);
      alert('Simulation failed');

    } finally {

      setIsSimulating(false);

    }
  };

  if (!isAuthenticated) {
=======
      setCurrentExperimentId(results.experiment_id || experimentId);
      setShowResults(true);
    } catch (error) {
      console.error('Simulation failed:', error);
      alert(error.response?.data?.detail || 'Simulation failed');
    } finally {
      setIsSimulating(false);
    }
  };

  const handleLoadAlgorithm = (template) => {
    handleLoadCircuitData(template, {
      preserveExperimentId: false,
      sharedView: false,
    });
  };

  const handleRunAlgorithm = async (template) => {
    handleLoadAlgorithm(template);
    await runSimulationForCircuit({
      qubits: template.circuit.qubits,
      nextGates: template.circuit.gates,
      experimentId: null,
    });
  };

  if (!sessionReady) {
    return (
      <div className="min-h-screen bg-dark-300 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-mono text-quantum-primary mb-2">Q</div>
          <p className="text-sm text-gray-400">Bootstrapping quantum workspace...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated && !isPublicShareView) {
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    return <AuthModal onAuthSuccess={handleAuthSuccess} />;
  }

  return (
<<<<<<< HEAD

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
=======
    <div className="flex flex-col h-screen bg-dark-300 text-white font-sans">
      <Header
        isAuthenticated={isAuthenticated}
        isReadOnly={isPublicShareView}
        user={user}
        onLogout={handleLogout}
        onRun={handleRunSimulation}
        onClearCircuit={handleClearCircuit}
        onLoadCircuit={handleLoadCircuitData}
        numQubits={numQubits}
        gates={gates}
        circuitName={currentCircuitName}
        onCircuitNameChange={setCurrentCircuitName}
        numShots={numShots}
        useNoise={useNoise}
        noiseModel={noiseModel}
        onShotsChange={setNumShots}
        onNoiseChange={setUseNoise}
        onNoiseModelChange={setNoiseModel}
      />

      <div className="flex flex-1 overflow-hidden gap-4 p-4">
        {!isPublicShareView && (
          <GateToolbar
            onGateSelect={setSelectedGateTemplate}
            selectedGateName={selectedGateTemplate?.name || null}
            onLoadAlgorithm={handleLoadAlgorithm}
            onRunAlgorithm={handleRunAlgorithm}
            isSimulating={isSimulating}
          />
        )}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

        <CircuitEditor
          numQubits={numQubits}
          gates={gates}
          onAddGate={handleAddGate}
          onRemoveGate={handleRemoveGate}
          onParameterChange={handleParameterChange}
          onNumQubitsChange={handleNumQubitsChange}
<<<<<<< HEAD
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
=======
          executingGateIds={syncedExecutingGateIds}
          currentExecutionStep={syncedExecutionStep}
          selectedGateTemplate={selectedGateTemplate}
          onSelectedGateChange={setSelectedGateTemplate}
          selectedTimeStep={selectedTimeStep}
          onTimeStepSelect={setSelectedTimeStep}
          onClearCircuit={handleClearCircuit}
          readOnly={isPublicShareView}
        />

        <CodeEditor numQubits={numQubits} gates={gates} />
      </div>

      {showResults && simulationResults && (
        <Suspense fallback={null}>
          <ResultsPanel
            results={simulationResults}
            selectedEvolutionIndex={selectedSimulationStep}
            onEvolutionStepChange={setSelectedSimulationStep}
            onClose={() => setShowResults(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
