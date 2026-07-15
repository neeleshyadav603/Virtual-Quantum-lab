import React, { useMemo } from 'react';
import {  Play, Pause } from 'lucide-react';

/**
 * State Evolution Timeline Component
 * Shows how quantum state evolves through the circuit
 */
export function StateEvolutionTimeline({ gates, numQubits }) {
  const stateTimeline = useMemo(() => {
    if (!gates || gates.length === 0) {
      return [];
    }

    // Create timeline of quantum states after each gate
    const timeline = [];
    
    // Group gates by time step
    const timeSteps = new Map();
    gates.forEach(gate => {
      if (!timeSteps.has(gate.timeStep)) {
        timeSteps.set(gate.timeStep, []);
      }
      timeSteps.get(gate.timeStep).push(gate);
    });

    // Convert to sorted array
    const sortedTimeSteps = Array.from(timeSteps.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([timeStep, gatesAtStep]) => ({
        timeStep,
        gates: gatesAtStep,
        description: gatesAtStep.map(g => g.gate.toUpperCase()).join(', '),
      }));

    timeline.push({
      step: -1,
      label: 'Initial',
      description: '|ψ⟩ = |0...0⟩',
      gates: [],
    });

    sortedTimeSteps.forEach((item, idx) => {
      timeline.push({
        step: item.timeStep,
        label: `Step ${idx + 1}`,
        description: `Apply: ${item.description}`,
        gates: item.gates,
      });
    });

    return timeline;
  }, [gates]);

  return (
    <div className="p-4 overflow-y-auto">
      <h3 className="text-sm font-bold text-quantum-primary mb-4">State Evolution</h3>
      
      <div className="space-y-0">
        {stateTimeline.map((item, idx) => (
          <div key={idx} className="relative">
            {/* Timeline connector */}
            {idx < stateTimeline.length - 1 && (
              <div className="absolute left-4 top-12 w-0.5 h-6 bg-quantum-primary/30"></div>
            )}

            {/* Timeline node */}
            <div className="flex gap-3 pb-4">
              {/* Node circle */}
              <div className="flex-shrink-0 flex items-center justify-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
                    item.step === -1
                      ? 'bg-green-600 text-white'
                      : 'bg-quantum-primary text-dark-300 ring-2 ring-quantum-primary/30'
                  }`}
                >
                  {item.step === -1 ? '|0⟩' : item.step}
                </div>
              </div>

              {/* Step content */}
              <div className="flex-1 pt-1">
                <div className="text-sm font-semibold text-white">{item.label}</div>
                <div className="text-xs text-gray-400 mt-1">{item.description}</div>

                {/* Gate details */}
                {item.gates.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.gates.map((gate) => (
                      <span
                        key={gate.id}
                        className="inline-block px-2 py-1 bg-dark-300 rounded text-xs font-mono text-quantum-primary border border-dark-400"
                      >
                        {gate.gate.toUpperCase()}(q{gate.target})
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Final state */}
        {stateTimeline.length > 1 && (
          <div className="mt-6 p-3 bg-dark-300 rounded border border-quantum-primary/30">
            <div className="text-xs font-bold text-quantum-primary mb-2">Final State Evolution</div>
            <p className="text-xs text-gray-400">
              Circuit has {gates.length} gate{gates.length !== 1 ? 's' : ''} across{' '}
              {Math.max(...gates.map(g => g.timeStep), 0) + 1} time step{
                Math.max(...gates.map(g => g.timeStep), 0) !== 0 ? 's' : ''
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * State Progression Visualization
 * Shows Bloch sphere snapshots at key points
 */
export function StateProgressionViewer({ simulationResults, gates }) {
  const [selectedStep, setSelectedStep] = React.useState(-1);

  if (!simulationResults || !gates || gates.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 p-4">
        <div className="text-center">
          <p className="text-sm mb-2">No simulation results</p>
          <p className="text-xs text-gray-600">Run simulation to view state progression</p>
        </div>
      </div>
    );
  }

  const timeSteps = new Set(gates.map(g => g.timeStep));
  const maxStep = Math.max(...timeSteps, 0);

  return (
    <div className="p-4 h-full overflow-auto">
      <h3 className="text-sm font-bold text-quantum-primary mb-4">State Progression</h3>

      {/* Step slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs text-gray-400">Step: {selectedStep === -1 ? 'Initial' : selectedStep}</label>
          <button className="text-xs text-quantum-primary hover:text-quantum-secondary transition flex items-center gap-1">
            <Play size={12} />
            Play
          </button>
        </div>
        <input
          type="range"
          min="-1"
          max={maxStep}
          value={selectedStep}
          onChange={(e) => setSelectedStep(parseInt(e.target.value))}
          className="w-full h-2 bg-dark-300 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Initial</span>
          <span>Final (t{maxStep})</span>
        </div>
      </div>

      {/* Final statevector info */}
      {simulationResults.statevector && (
        <div className="space-y-2">
          <div className="text-xs text-gray-400 font-semibold">State Vector</div>
          <div className="max-h-40 overflow-y-auto">
            {(simulationResults.statevector || []).slice(0, 8).map((amp, idx) => {
              const magnitude = typeof amp === 'object'
                ? Math.sqrt((amp.real || 0) ** 2 + (amp.imag || 0) ** 2)
                : Math.abs(amp);
              const percent = (magnitude * 100).toFixed(1);

              if (magnitude < 0.001) return null;

              return (
                <div key={idx} className="flex items-center gap-2 text-xs mb-1">
                  <span className="w-8 font-mono text-gray-500">|{idx}⟩</span>
                  <div className="flex-1 h-2 bg-dark-300 rounded overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-quantum-primary to-cyan-500"
                      style={{ width: `${Math.min(percent, 100)}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-gray-500">{percent}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
