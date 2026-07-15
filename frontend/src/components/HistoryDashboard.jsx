import React, { useCallback, useEffect, useState } from 'react';
import { History, Upload, X } from 'lucide-react';
import { getSimulationHistory, loadExperiment } from '../services/api';

export default function HistoryDashboard({ isOpen, onClose, onLoadCircuit }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      setHistory(await getSimulationHistory());
      setError('');
    } catch (err) {
      setError('Failed to load simulation history');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      loadHistory();
    }
  }, [isOpen, loadHistory]);

  if (!isOpen) return null;

  const handleOpenExperiment = async (experimentId) => {
    if (!onLoadCircuit) {
      return;
    }

    try {
      const experiment = await loadExperiment(experimentId);
      onLoadCircuit(experiment);
      onClose();
    } catch (loadError) {
      setError('Failed to open the circuit from history');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] p-4">
      <div className="bg-dark-100 border border-dark-300 rounded-lg shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col">
        <div className="bg-dark-200 px-6 py-4 border-b border-dark-300 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Simulation History</h2>
            <p className="text-xs text-gray-400">Recent simulation runs saved to your account.</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-dark-300 rounded transition">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {loading && <p className="text-gray-400">Loading...</p>}
          {error && <p className="text-red-300">{error}</p>}
          {!loading && !error && history.length === 0 && (
            <p className="text-gray-400">No simulation history yet.</p>
          )}

          <div className="space-y-3">
            {history.map((item) => (
              <div key={item.id} className="bg-dark-200 border border-dark-300 rounded p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <History size={16} className="text-quantum-primary" />
                    {item.experiment_name}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">
                      {item.created_at ? new Date(item.created_at).toLocaleString() : 'Unknown time'}
                    </span>
                    {onLoadCircuit && (
                      <button
                        onClick={() => handleOpenExperiment(item.experiment_id)}
                        className="p-2 bg-blue-600 hover:bg-blue-700 rounded text-white transition"
                        title="Load experiment"
                      >
                        <Upload size={14} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-gray-300">
                  <div>Shots: {item.shots}</div>
                  <div>Backend: {item.backend_used}</div>
                  <div>Execution: {Number(item.execution_time || 0).toFixed(4)}s</div>
                </div>
                <pre className="mt-3 bg-dark-300 rounded p-3 text-xs text-gray-300 overflow-auto">
                  {JSON.stringify(item.counts || {}, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
