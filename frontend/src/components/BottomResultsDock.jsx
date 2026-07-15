import React, { useState } from 'react';
import {
  BarChart3,
  Globe,
  Zap,
  X,
  ChevronUp,
  Download,
  Copy,
  Settings,
  Grid,
  TrendingUp,
} from 'lucide-react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

import Bloch3D from './Bloch3D';

import {
  EnhancedHistogram,
  StateVectorDisplay,
  QSphere,
  ProbabilityMatrix,
} from './VisualizationComponents';

import {
  StateEvolutionTimeline,
  StateProgressionViewer,
} from './StateEvolution';

export default function BottomResultsDock({
  results,
  isVisible,
  onToggle,
  onClose,
  isSimulating,
  numQubits,
  gates,
  onSimulate,
  onClear,
  numShots = 1024,
  useNoise = false,
  onShotsChange = () => {},
  onNoiseChange = () => {},
}) {
  const [activeTab, setActiveTab] = useState('histogram');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [localShots, setLocalShots] = useState(numShots);
  const [localNoise, setLocalNoise] = useState(useNoise);
  const [noiseModel, setNoiseModel] = useState('depolarizing');

  const noiseModels = [
    { value: 'depolarizing', label: 'Depolarizing Noise' },
    { value: 'thermal', label: 'Thermal Relaxation' },
    { value: 'amplitude_damping', label: 'Amplitude Damping' },
    { value: 'phase_damping', label: 'Phase Damping' },
    { value: 'pauli_twirl', label: 'Pauli Twirl' },
  ];

  const handleSimulate = async () => {
    const circuitData = {
      qubits: numQubits,
      gates: gates.map((g) => ({
        gate: g.gate,
        target: g.target,
        control: g.control,
        parameter: g.parameter,
      })),
      shots: localShots,
      use_noise: localNoise,
      noise_model: localNoise ? noiseModel : null,
    };

    await onSimulate(circuitData);
  };

  if (!isVisible) return null;

  const chartData = Object.entries(results?.probabilities || {}).map(
    ([state, probability]) => ({
      state,
      probability: (probability * 100).toFixed(2),
    })
  );

  const statevectorData = (results?.statevector || []).map((sv, idx) => ({
    idx,
    magnitude: Math.abs(sv),
  }));

  const hasResults = results && Object.keys(results).length > 0;

  return (
    <div className="h-[45vh] bg-dark-100 border-t border-dark-300 flex flex-col overflow-y-auto">

      {/* Header */}

      <div className="bg-dark-200 px-6 py-3 border-b border-dark-300 flex items-center justify-between">
        <div className="flex items-center gap-3">

          <h3 className="text-lg font-bold text-quantum-primary">
            {isCollapsed ? '▶ Results Panel' : '▼ Results Panel'}
          </h3>

          {hasResults && (
            <span className="text-xs bg-quantum-primary text-dark-300 px-2 py-1 rounded">
              Ready
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-dark-300 rounded transition"
          >
            <ChevronUp size={18} className={isCollapsed ? 'rotate-180' : ''} />
          </button>

          <button
            onClick={onToggle}
            className="p-2 hover:bg-dark-300 rounded transition"
          >
            <X size={18} />
          </button>

        </div>
      </div>

      {!isCollapsed && (
        <>
          {/* Controls */}

          <div className="bg-dark-200 px-6 py-3 border-b border-dark-300 flex items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-400">Shots:</label>

                <input
                  type="number"
                  value={localShots}
                  onChange={(e) => setLocalShots(parseInt(e.target.value))}
                  min="1"
                  className="bg-dark-300 border border-dark-400 rounded px-2 py-1 text-white text-sm w-20 font-mono"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">

                <input
                  type="checkbox"
                  checked={localNoise}
                  onChange={(e) => setLocalNoise(e.target.checked)}
                />

                <span className="text-sm text-gray-300">Noisy Sim</span>

              </label>

              {localNoise && (
                <select
                  value={noiseModel}
                  onChange={(e) => setNoiseModel(e.target.value)}
                  className="bg-dark-300 border border-dark-400 rounded px-2 py-1 text-white text-sm"
                >
                  {noiseModels.map((model) => (
                    <option key={model.value} value={model.value}>
                      {model.label}
                    </option>
                  ))}
                </select>
              )}

            </div>

            <div className="flex items-center gap-2">

              <button
                onClick={handleSimulate}
                disabled={isSimulating || gates.length === 0}
                className="flex items-center gap-2 bg-gradient-to-r from-quantum-primary to-quantum-secondary text-dark-300 font-semibold px-4 py-1.5 rounded"
              >
                <Zap size={16} />
                {isSimulating ? 'Running...' : 'Run'}
              </button>

              <button
                onClick={onClear}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
              >
                Clear
              </button>

            </div>
          </div>

          {/* Tabs */}

          {hasResults && (
            <div className="bg-dark-200 flex border-b border-dark-300 overflow-x-auto">

              <button
                onClick={() => setActiveTab('histogram')}
                className={`flex items-center gap-2 px-4 py-2 ${
                  activeTab === 'histogram'
                    ? 'text-quantum-primary'
                    : 'text-gray-400'
                }`}
              >
                <BarChart3 size={16} />
                Histogram
              </button>

              <button
                onClick={() => setActiveTab('statevector')}
                className={`flex items-center gap-2 px-4 py-2 ${
                  activeTab === 'statevector'
                    ? 'text-quantum-primary'
                    : 'text-gray-400'
                }`}
              >
                <Globe size={16} />
                State Vector
              </button>

              <button
                onClick={() => setActiveTab('qsphere')}
                className={`flex items-center gap-2 px-4 py-2 ${
                  activeTab === 'qsphere'
                    ? 'text-quantum-primary'
                    : 'text-gray-400'
                }`}
              >
                <Grid size={16} />
                Q-Sphere
              </button>

              <button
                onClick={() => setActiveTab('bloch')}
                className={`flex items-center gap-2 px-4 py-2 ${
                  activeTab === 'bloch'
                    ? 'text-quantum-primary'
                    : 'text-gray-400'
                }`}
              >
                <Zap size={16} />
                Bloch Sphere
              </button>

              <button
                onClick={() => setActiveTab('matrix')}
                className={`flex items-center gap-2 px-4 py-2 ${
                  activeTab === 'matrix'
                    ? 'text-quantum-primary'
                    : 'text-gray-400'
                }`}
              >
                <Grid size={16} />
                Probabilities
              </button>

              <button
                onClick={() => setActiveTab('evolution')}
                className={`flex items-center gap-2 px-4 py-2 ${
                  activeTab === 'evolution'
                    ? 'text-quantum-primary'
                    : 'text-gray-400'
                }`}
              >
                <TrendingUp size={16} />
                Evolution
              </button>

            </div>
          )}

          {/* Content */}

          <div className="flex-1 overflow-auto p-4">

            {!hasResults ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500">
                <BarChart3 size={32} className="mb-2 opacity-50" />
                <p className="text-sm">Run a simulation to see results</p>
              </div>

            ) : activeTab === 'histogram' ? (
              <EnhancedHistogram data={chartData} />

            ) : activeTab === 'statevector' ? (
              <StateVectorDisplay statevector={results?.statevector || []} />

            ) : activeTab === 'qsphere' ? (
              <QSphere statevector={results?.statevector || []} />

            ) : activeTab === 'matrix' ? (
              <ProbabilityMatrix probabilities={results?.probabilities || {}} />

            ) : activeTab === 'evolution' ? (
              <>
                <StateEvolutionTimeline gates={gates} numQubits={numQubits} />
                <StateProgressionViewer simulationResults={results} gates={gates} />
              </>
            ) : activeTab === 'bloch' ? (
              <Bloch3D statevector={results?.statevector || []} />
            ) : null}

          </div>

        </>
      )}
    </div>
  );
}