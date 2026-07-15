import React from 'react';
import { X, BarChart3, Globe, Zap, Grid } from 'lucide-react';
import {
  EnhancedHistogram,
  StateVectorDisplay,
  QSphere,
  ProbabilityMatrix
} from './VisualizationComponents';
import BlochSphere from './BlochSphere';

export default function ResultsPanel({ results, onClose }) {

  const [activeTab, setActiveTab] = React.useState('histogram');

  const chartData = Object.entries(results?.probabilities || {}).map(([state, probability]) => ({
    state,
    probability: (probability * 100).toFixed(2)
  }));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">

      <div className="bg-dark-100 border border-quantum-primary rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-300">
          <h2 className="text-xl font-bold text-quantum-primary">
            📊 Simulation Results
          </h2>

          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-300 rounded"
          >
            <X size={22} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-dark-300 overflow-x-auto">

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
          <button
            onClick={onClose}
            className="px-5 py-2 bg-quantum-primary text-black font-semibold rounded"
          >
            Close
          </button>
        </div>

      </div>

    </div>
  );
}