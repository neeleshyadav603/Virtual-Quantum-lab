import React from 'react';
<<<<<<< HEAD
import { X, BarChart3, Globe, Zap, Grid } from 'lucide-react';
=======
import { AlertTriangle, BarChart3, Globe, Grid, X, Zap } from 'lucide-react';

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
import {
  EnhancedHistogram,
  StateVectorDisplay,
  QSphere,
<<<<<<< HEAD
  ProbabilityMatrix
} from './VisualizationComponents';
import BlochSphere from './BlochSphere';

export default function ResultsPanel({ results, onClose }) {

  const [activeTab, setActiveTab] = React.useState('histogram');

  const chartData = Object.entries(results?.probabilities || {}).map(([state, probability]) => ({
    state,
    probability: (probability * 100).toFixed(2)
=======
  ProbabilityMatrix,
} from './VisualizationComponents';
import Bloch3D from './Bloch3D';
import { StateEvolutionTimeline } from './StateEvolution';

function getActiveBlochVectors(results, activeStep) {
  if (activeStep?.bloch_vectors?.length) {
    return activeStep.bloch_vectors;
  }

  if (results?.bloch_vectors?.length) {
    return results.bloch_vectors;
  }

  if (results?.bloch) {
    return [{ qubit: 0, ...results.bloch }];
  }

  return [];
}

export default function ResultsPanel({
  results,
  selectedEvolutionIndex = 0,
  onEvolutionStepChange,
  onClose,
}) {
  const [activeTab, setActiveTab] = React.useState('histogram');
  const [isEvolutionPlaying, setIsEvolutionPlaying] = React.useState(false);
  const [selectedBlochQubit, setSelectedBlochQubit] = React.useState(0);

  const activeStep = results?.evolution?.[selectedEvolutionIndex];
  const activeStatevector = activeStep?.statevector || results?.statevector || [];
  const activeProbabilities = activeStep?.probabilities || results?.probabilities || {};
  const activeBlochVectors = getActiveBlochVectors(results, activeStep);
  const activeBlochVector = activeBlochVectors.find((item) => item.qubit === selectedBlochQubit) || activeBlochVectors[0] || null;
  const stepCaption = activeStep
    ? `${activeStep.label} | ${activeStep.gate || 'Initial state'}`
    : 'Final measured distribution';

  React.useEffect(() => {
    setIsEvolutionPlaying(false);
  }, [results]);

  React.useEffect(() => {
    if (!activeBlochVectors.length) {
      return;
    }

    const hasSelectedQubit = activeBlochVectors.some((item) => item.qubit === selectedBlochQubit);
    if (!hasSelectedQubit) {
      setSelectedBlochQubit(activeBlochVectors[0].qubit);
    }
  }, [activeBlochVectors, selectedBlochQubit]);

  React.useEffect(() => {
    if (!isEvolutionPlaying || !results?.evolution?.length) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      if (selectedEvolutionIndex >= results.evolution.length - 1) {
        setIsEvolutionPlaying(false);
        return;
      }

      onEvolutionStepChange?.(selectedEvolutionIndex + 1);
    }, 900);

    return () => window.clearInterval(interval);
  }, [isEvolutionPlaying, onEvolutionStepChange, results, selectedEvolutionIndex]);

  const chartData = Object.entries(activeProbabilities).map(([state, probability]) => ({
    state,
    probability: (probability * 100).toFixed(2),
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  }));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
<<<<<<< HEAD

      <div className="bg-dark-100 border border-quantum-primary rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-300">
          <h2 className="text-xl font-bold text-quantum-primary">
            📊 Simulation Results
          </h2>
=======
      <div className="bg-dark-100 border border-quantum-primary rounded-lg w-full max-w-7xl h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-300">
          <div>
            <h2 className="text-xl font-bold text-quantum-primary">Simulation Results</h2>
            <p className="text-xs text-gray-500 mt-1">
              Backend {results?.backend_used || 'aer_simulator'} | Execution {Number(results?.execution_time || 0).toFixed(4)}s
              {results?.noise_model ? ` | Noise ${results.noise_model}` : ''}
            </p>
          </div>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-300 rounded"
          >
            <X size={22} />
          </button>
        </div>

<<<<<<< HEAD
        {/* Tabs */}
        <div className="flex border-b border-dark-300 overflow-x-auto">

=======
        {results?.visualization_warning && (
          <div className="px-6 py-3 border-b border-dark-300 bg-amber-500/10 text-amber-200 text-xs flex items-center gap-2">
            <AlertTriangle size={14} />
            {results.visualization_warning}
          </div>
        )}

        <div className="flex border-b border-dark-300 overflow-x-auto">
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
          <button
            onClick={() => setActiveTab('histogram')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 ${
              activeTab === 'histogram'
                ? 'border-quantum-primary text-quantum-primary'
                : 'border-transparent text-gray-400'
            }`}
          >
            <BarChart3 size={18} />
            Histogram
          </button>
<<<<<<< HEAD

=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
          <button
            onClick={() => setActiveTab('statevector')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 ${
              activeTab === 'statevector'
                ? 'border-quantum-primary text-quantum-primary'
                : 'border-transparent text-gray-400'
            }`}
          >
            <Globe size={18} />
            State Vector
          </button>
<<<<<<< HEAD

=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
          <button
            onClick={() => setActiveTab('qsphere')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 ${
              activeTab === 'qsphere'
                ? 'border-quantum-primary text-quantum-primary'
                : 'border-transparent text-gray-400'
            }`}
          >
            <Grid size={18} />
            Q-Sphere
          </button>
<<<<<<< HEAD

=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
          <button
            onClick={() => setActiveTab('probabilities')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 ${
              activeTab === 'probabilities'
                ? 'border-quantum-primary text-quantum-primary'
                : 'border-transparent text-gray-400'
            }`}
          >
            <Grid size={18} />
            Probabilities
          </button>
<<<<<<< HEAD

=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
          <button
            onClick={() => setActiveTab('bloch')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 ${
              activeTab === 'bloch'
                ? 'border-quantum-primary text-quantum-primary'
                : 'border-transparent text-gray-400'
            }`}
          >
            <Zap size={18} />
            Bloch Sphere
          </button>
<<<<<<< HEAD

        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">

          {activeTab === 'histogram' && (
            <EnhancedHistogram data={chartData} />
          )}

          {activeTab === 'statevector' && (
            <StateVectorDisplay statevector={results?.statevector || []} />
          )}

          {activeTab === 'qsphere' && (
            <QSphere statevector={results?.statevector || []} />
          )}

          {activeTab === 'probabilities' && (
            <ProbabilityMatrix probabilities={results?.probabilities || {}} />
          )}

          {activeTab === 'bloch' && (
            results?.statevector && results.statevector.length >= 2
              ? <BlochSphere statevector={results.statevector} />
              : (
                <div className="text-center text-gray-400 mt-20">
                  Bloch sphere available only for single-qubit circuits
                </div>
              )
          )}

        </div>

        {/* Footer */}
        <div className="border-t border-dark-300 p-4 flex justify-end">
=======
          <button
            onClick={() => setActiveTab('evolution')}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 ${
              activeTab === 'evolution'
                ? 'border-quantum-primary text-quantum-primary'
                : 'border-transparent text-gray-400'
            }`}
          >
            <Zap size={18} />
            Evolution
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {activeTab !== 'evolution' && (
            <div className="mb-4 rounded border border-dark-300 bg-dark-200 px-4 py-3 text-xs text-gray-300">
              {stepCaption}
            </div>
          )}

          {activeTab === 'histogram' && (
            <div className="h-full min-h-[420px]">
              <EnhancedHistogram data={chartData} />
            </div>
          )}

          {activeTab === 'statevector' && (
            <StateVectorDisplay statevector={activeStatevector} />
          )}

          {activeTab === 'qsphere' && (
            <QSphere statevector={activeStatevector} />
          )}

          {activeTab === 'probabilities' && (
            <ProbabilityMatrix probabilities={activeProbabilities} />
          )}

          {activeTab === 'bloch' && (
            activeBlochVector ? (
              <div className="space-y-4 h-full">
                <div className="flex items-center justify-between gap-4">
                  <div className="text-xs text-gray-400">
                    {stepCaption}
                  </div>

                  {activeBlochVectors.length > 1 && (
                    <div className="flex items-center gap-2">
                      {activeBlochVectors.map((item) => (
                        <button
                          key={item.qubit}
                          type="button"
                          onClick={() => setSelectedBlochQubit(item.qubit)}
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
                <Bloch3D
                  statevector={activeStatevector}
                  blochVector={activeBlochVector}
                />
              </div>
            ) : (
              <div className="text-center text-gray-400 mt-20">
                Bloch sphere data is unavailable for this simulation step.
              </div>
            )
          )}

          {activeTab === 'evolution' && (
            <StateEvolutionTimeline
              evolution={results?.evolution || []}
              selectedIndex={selectedEvolutionIndex}
              onSelectIndex={onEvolutionStepChange}
              isPlaying={isEvolutionPlaying}
              onTogglePlay={() => {
                if (selectedEvolutionIndex >= (results?.evolution?.length || 1) - 1) {
                  onEvolutionStepChange?.(0);
                }
                setIsEvolutionPlaying((current) => !current);
              }}
              onNextStep={() => {
                const nextIndex = Math.min(selectedEvolutionIndex + 1, (results?.evolution?.length || 1) - 1);
                onEvolutionStepChange?.(nextIndex);
              }}
              onPreviousStep={() => {
                const previousIndex = Math.max(selectedEvolutionIndex - 1, 0);
                onEvolutionStepChange?.(previousIndex);
              }}
              onReset={() => {
                setIsEvolutionPlaying(false);
                onEvolutionStepChange?.(0);
              }}
              selectedBlochQubit={selectedBlochQubit}
              onBlochQubitChange={setSelectedBlochQubit}
            />
          )}
        </div>

        <div className="border-t border-dark-300 p-4 flex items-center justify-between gap-4">
          <div className="text-xs text-gray-500">
            {results?.evolution?.length
              ? `Tracking step ${selectedEvolutionIndex + 1} of ${results.evolution.length}`
              : 'No evolution timeline returned'}
          </div>

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
          <button
            onClick={onClose}
            className="px-5 py-2 bg-quantum-primary text-black font-semibold rounded"
          >
            Close
          </button>
        </div>
<<<<<<< HEAD

      </div>

    </div>
  );
}
=======
      </div>
    </div>
  );
}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
