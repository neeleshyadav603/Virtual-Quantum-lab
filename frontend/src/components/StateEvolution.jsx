<<<<<<< HEAD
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
=======
import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

import Bloch3D from './Bloch3D';
import { EnhancedHistogram, StateVectorDisplay } from './VisualizationComponents';
import { formatBasisState } from '../services/circuitUtils';

function formatAmplitude(amplitude = { real: 0, imag: 0 }) {
  const real = amplitude.real ?? 0;
  const imag = amplitude.imag ?? 0;
  return `${real.toFixed(3)} ${imag >= 0 ? '+' : '-'} ${Math.abs(imag).toFixed(3)}i`;
}

function buildStatevectorChanges(previousState = [], currentState = []) {
  const width = Math.max(Math.ceil(Math.log2(currentState.length || 1)), 1);

  return currentState
    .map((amplitude, index) => {
      const previousAmplitude = previousState[index] || { real: 0, imag: 0 };
      const deltaReal = (amplitude.real ?? 0) - (previousAmplitude.real ?? 0);
      const deltaImag = (amplitude.imag ?? 0) - (previousAmplitude.imag ?? 0);
      const deltaMagnitude = Math.sqrt((deltaReal ** 2) + (deltaImag ** 2));

      return {
        basis: `|${formatBasisState(index, width)}>`,
        current: formatAmplitude(amplitude),
        previous: formatAmplitude(previousAmplitude),
        delta: deltaMagnitude,
      };
    })
    .filter((entry) => entry.delta >= 0.001)
    .sort((left, right) => right.delta - left.delta)
    .slice(0, 8);
}

function buildProbabilityChart(probabilities = {}) {
  return Object.entries(probabilities).map(([state, probability]) => ({
    state,
    probability: (probability * 100).toFixed(2),
  }));
}

export function StateEvolutionTimeline({
  evolution = [],
  selectedIndex = 0,
  onSelectIndex,
  isPlaying = false,
  onTogglePlay,
  onNextStep,
  onPreviousStep,
  onReset,
  selectedBlochQubit = 0,
  onBlochQubitChange,
}) {
  const activeState = evolution[selectedIndex] || evolution[evolution.length - 1];
  const previousState = selectedIndex > 0 ? evolution[selectedIndex - 1] : null;
  const statevectorChanges = buildStatevectorChanges(previousState?.statevector, activeState?.statevector);
  const probabilityChart = buildProbabilityChart(activeState?.probabilities || {});
  const blochVectors = activeState?.bloch_vectors || [];
  const activeBlochVector = blochVectors.find((item) => item.qubit === selectedBlochQubit) || blochVectors[0] || null;

  if (!evolution.length) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No state evolution data available for this circuit.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 h-full">
      <div className="space-y-3 overflow-y-auto pr-1">
        <div>
          <h3 className="text-sm font-bold text-quantum-primary">Gate-by-Gate Evolution</h3>
          <p className="text-xs text-gray-400 mt-1">
            Each step shows the immediate state update after a single gate execution.
          </p>
        </div>

        {evolution.map((item, index) => (
          <button
            key={`${item.step}-${index}`}
            onClick={() => onSelectIndex?.(index)}
            className={`w-full text-left rounded border p-3 transition ${
              selectedIndex === index
                ? 'bg-quantum-primary/20 border-quantum-primary'
                : 'bg-dark-200 border-dark-300 hover:border-dark-400'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-white">{item.label}</div>
              <div className="text-[10px] uppercase tracking-wide text-gray-500">
                {item.layer !== undefined && item.layer >= 0 ? `Layer t${item.layer}` : 'Initial'}
              </div>
            </div>

            <div className="text-xs text-gray-400 mt-2">
              {item.gate || 'Initial state |0...0>'}
            </div>

            <div className="text-[11px] text-gray-500 mt-2 leading-relaxed">
              {item.explanation}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-dark-200 border border-dark-300 rounded p-4 overflow-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-bold text-quantum-primary">
              {activeState?.label || 'Selected Step'}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              {activeState?.gate || 'Initial state'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onPreviousStep}
              disabled={selectedIndex <= 0}
              className="inline-flex items-center gap-2 rounded bg-dark-300 px-3 py-2 text-xs text-gray-300 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={14} />
              Previous Step
            </button>
            <button
              type="button"
              onClick={onNextStep}
              disabled={selectedIndex >= evolution.length - 1}
              className="inline-flex items-center gap-2 rounded bg-dark-300 px-3 py-2 text-xs text-gray-300 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next Step
              <ChevronRight size={14} />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-2 rounded bg-quantum-primary px-3 py-2 text-xs font-semibold text-dark-300 transition hover:opacity-90"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              {isPlaying ? 'Pause' : 'Auto Play'}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded bg-dark-300 px-3 py-2 text-xs text-gray-300 transition hover:text-white"
            >
              <RotateCcw size={14} />
              Reset Simulation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div className="rounded border border-dark-300 bg-dark-300/70 p-3">
            <div className="text-[10px] uppercase tracking-[0.16em] text-gray-500">Step Explanation</div>
            <p className="mt-2 text-sm text-gray-200 leading-relaxed">
              {activeState?.explanation || 'No explanation available for this step.'}
            </p>
          </div>

          <div className="rounded border border-dark-300 bg-dark-300/70 p-3">
            <div className="text-[10px] uppercase tracking-[0.16em] text-gray-500">Quantum State Transition</div>
            <p className="mt-2 text-sm text-gray-200 leading-relaxed">
              {activeState?.transition_summary || 'Transition summary unavailable.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <section className="rounded border border-dark-300 bg-dark-300/50 overflow-hidden">
            <div className="px-4 py-3 border-b border-dark-300">
              <div className="text-sm font-semibold text-white">Current Statevector</div>
              <div className="text-xs text-gray-500 mt-1">Amplitude view after this gate executes.</div>
            </div>
            <div className="max-h-[360px] overflow-auto">
              <StateVectorDisplay statevector={activeState?.statevector || []} />
            </div>
          </section>

          <section className="rounded border border-dark-300 bg-dark-300/50 overflow-hidden">
            <div className="px-4 py-3 border-b border-dark-300">
              <div className="text-sm font-semibold text-white">Probability Distribution</div>
              <div className="text-xs text-gray-500 mt-1">Ideal basis-state probabilities at the selected step.</div>
            </div>
            <div className="h-[360px] p-4">
              <EnhancedHistogram data={probabilityChart} />
            </div>
          </section>

          <section className="rounded border border-dark-300 bg-dark-300/50 overflow-hidden">
            <div className="px-4 py-3 border-b border-dark-300">
              <div className="text-sm font-semibold text-white">Statevector Change</div>
              <div className="text-xs text-gray-500 mt-1">Largest amplitude updates compared with the previous step.</div>
            </div>
            <div className="p-4 space-y-3 max-h-[360px] overflow-auto">
              {statevectorChanges.length > 0 ? statevectorChanges.map((change) => (
                <div key={change.basis} className="rounded border border-dark-300 bg-dark-200/60 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm text-quantum-primary">{change.basis}</span>
                    <span className="text-xs text-gray-500">delta {change.delta.toFixed(3)}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 text-xs">
                    <div>
                      <div className="text-gray-500 uppercase tracking-wide">Before</div>
                      <div className="mt-1 font-mono text-gray-300">{change.previous}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 uppercase tracking-wide">After</div>
                      <div className="mt-1 font-mono text-gray-300">{change.current}</div>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-sm text-gray-400">
                  No visible amplitude change from the previous step.
                </div>
              )}
            </div>
          </section>

          <section className="rounded border border-dark-300 bg-dark-300/50 overflow-hidden">
            <div className="px-4 py-3 border-b border-dark-300">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">Bloch Sphere Update</div>
                  <div className="text-xs text-gray-500 mt-1">Single-qubit view for the selected step.</div>
                </div>

                {blochVectors.length > 1 && (
                  <div className="flex items-center gap-2">
                    {blochVectors.map((item) => (
                      <button
                        key={item.qubit}
                        type="button"
                        onClick={() => onBlochQubitChange?.(item.qubit)}
                        className={`rounded px-2 py-1 text-[11px] font-mono transition ${
                          selectedBlochQubit === item.qubit
                            ? 'bg-quantum-primary text-dark-300'
                            : 'bg-dark-200 text-gray-300 hover:text-white'
                        }`}
                      >
                        q{item.qubit}
                      </button>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
                    ))}
                  </div>
                )}
              </div>
            </div>
<<<<<<< HEAD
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
=======

            <div className="h-[360px] p-4">
              {activeBlochVector ? (
                <Bloch3D
                  statevector={activeState?.statevector || []}
                  blochVector={activeBlochVector}
                />
              ) : (
                <div className="flex items-center justify-center h-full text-sm text-gray-400">
                  Bloch data unavailable for this step.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    </div>
  );
}
