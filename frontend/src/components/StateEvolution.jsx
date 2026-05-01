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
                    ))}
                  </div>
                )}
              </div>
            </div>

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
    </div>
  );
}
