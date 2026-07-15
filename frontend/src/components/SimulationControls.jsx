import React, { useState } from 'react';
import { Play, RotateCcw, Trash2, Zap } from 'lucide-react';
import { simulateCircuit } from '../services/api';

export default function SimulationControls({
  numQubits,
  gates,
  isSimulating,
  onSimulate,
  onClear,
}) {
  const [numShots, setNumShots] = useState(1024);
  const [useNoise, setUseNoise] = useState(false);

  const handleSimulate = async () => {
    const circuitData = {
      qubits: numQubits,
      gates: gates.map(g => ({
        gate: g.gate,
        target: g.target,
        control: g.control,
        parameter: g.parameter,
      })),
      shots: numShots,
      use_noise: useNoise,
    };

    await onSimulate(circuitData);
  };

  return (
    <div className="bg-dark-100 border-t border-dark-300 px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        {/* Left Controls */}
        <div className="flex items-center gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Shots</label>
            <input
              type="number"
              value={numShots}
              onChange={(e) => setNumShots(parseInt(e.target.value))}
              min="1"
              className="bg-dark-200 border border-dark-300 rounded px-3 py-2 text-white text-sm w-24 font-mono"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={useNoise}
              onChange={(e) => setUseNoise(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-gray-300">Noisy Simulation</span>
          </label>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulate}
            disabled={isSimulating || gates.length === 0}
            className="flex items-center gap-2 bg-gradient-to-r from-quantum-primary to-quantum-secondary text-dark-300 font-bold px-6 py-2 rounded hover:opacity-80 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Zap size={18} />
            {isSimulating ? 'Simulating...' : 'Set up and run'}
          </button>

          <button
            onClick={onClear}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded transition"
          >
            <RotateCcw size={18} />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
