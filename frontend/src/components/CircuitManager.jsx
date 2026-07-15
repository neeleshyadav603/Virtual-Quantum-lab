<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { X, Save, Upload, Trash2, Copy, Share2 } from 'lucide-react';
import api from '../services/api';

export default function CircuitManager({ isOpen, onClose, circuitData, onLoadCircuit }) {
=======
import React, { useCallback, useEffect, useState } from 'react';
import { X, Save, Upload, Trash2, Copy, Share2 } from 'lucide-react';
import {
  deleteExperiment,
  duplicateExperiment,
  listExperiments,
  saveExperiment,
  shareExperiment,
} from '../services/api';

export default function CircuitManager({ isOpen, onClose, circuitData, circuitName, onLoadCircuit }) {
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  const [experiments, setExperiments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [showSaveForm, setShowSaveForm] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

<<<<<<< HEAD
  if (!isOpen) return null;

  useEffect(() => {
    loadExperiments();
  }, []);

  const loadExperiments = async () => {
    try {
      setLoading(true);
      const response = await api.get('/experiments');
      setExperiments(response.data);
=======
  const loadExperiments = useCallback(async () => {
    try {
      setLoading(true);
      const response = await listExperiments();
      setExperiments(response);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      setError('');
    } catch (err) {
      setError('Failed to load experiments');
      console.error(err);
    } finally {
      setLoading(false);
    }
<<<<<<< HEAD
  };
=======
  }, []);

  useEffect(() => {
    if (isOpen) {
      setNewName(circuitName || 'My Quantum Circuit');
      setError('');
      setSuccess('');
      loadExperiments();
    }
  }, [circuitName, isOpen, loadExperiments]);

  if (!isOpen) return null;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

  const handleSaveCircuit = async () => {
    if (!newName.trim()) {
      setError('Circuit name is required');
      return;
    }

    try {
      setLoading(true);
<<<<<<< HEAD
      const response = await api.post('/experiments', {
=======
      const response = await saveExperiment({
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        name: newName,
        description: newDesc,
        circuit: {
          qubits: circuitData.numQubits,
          gates: circuitData.gates,
        },
      });

<<<<<<< HEAD
      setExperiments([...experiments, response.data]);
=======
      setExperiments((current) => [response, ...current]);
      onLoadCircuit?.(response);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      setSuccess(`Circuit "${newName}" saved successfully!`);
      setNewName('');
      setNewDesc('');
      setShowSaveForm(false);

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to save circuit');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadCircuit = (experiment) => {
    if (experiment.circuit && onLoadCircuit) {
<<<<<<< HEAD
      onLoadCircuit({
        numQubits: experiment.circuit.qubits || 3,
        gates: experiment.circuit.gates || [],
      });
=======
      onLoadCircuit(experiment);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      setSuccess(`Loaded circuit: ${experiment.name}`);
      setTimeout(() => onClose(), 1500);
    }
  };

  const handleDeleteCircuit = async (id) => {
    if (!window.confirm('Are you sure you want to delete this circuit?')) return;

    try {
      setLoading(true);
<<<<<<< HEAD
      await api.delete(`/experiments/${id}`);
      setExperiments(experiments.filter((exp) => exp.id !== id));
=======
      await deleteExperiment(id);
      setExperiments((current) => current.filter((exp) => exp.id !== id));
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      setSuccess('Circuit deleted successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete circuit');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicateCircuit = async (experiment) => {
    try {
      setLoading(true);
<<<<<<< HEAD
      const response = await api.post('/experiments', {
        name: `${experiment.name} (Copy)`,
        description: experiment.description,
        circuit: experiment.circuit,
      });

      setExperiments([...experiments, response.data]);
=======
      const response = await duplicateExperiment(experiment.id);

      setExperiments((current) => [response, ...current]);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      setSuccess('Circuit duplicated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to duplicate circuit');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD
=======
  const handleShareCircuit = async (experiment) => {
    try {
      setLoading(true);
      const response = await shareExperiment(experiment.id, !experiment.is_shared);
      setExperiments((current) => current.map((exp) => (exp.id === response.id ? response : exp)));

      if (response.is_shared) {
        const shareUrl = response.share_url || `${window.location.origin}${window.location.pathname}?share=${response.share_token}`;
        await navigator.clipboard.writeText(shareUrl);
        setSuccess('Share link copied to clipboard');
      } else {
        setSuccess('Sharing disabled for this circuit');
      }

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update sharing');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
      <div className="bg-dark-100 border border-dark-300 rounded-lg shadow-2xl w-full max-w-2xl max-h-96 flex flex-col">
        {/* Header */}
        <div className="bg-dark-200 px-6 py-4 border-b border-dark-300 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Circuit Manager</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-dark-300 rounded transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div className="bg-red-900/30 border border-red-500 text-red-300 px-4 py-2 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-900/30 border border-green-500 text-green-300 px-4 py-2 text-sm">
            {success}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {showSaveForm ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Save New Circuit</h3>
              <input
                type="text"
                placeholder="Circuit name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-dark-200 border border-dark-300 rounded px-3 py-2 text-white focus:outline-none focus:border-quantum-primary"
              />
              <textarea
                placeholder="Description (optional)"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                rows="3"
                className="w-full bg-dark-200 border border-dark-300 rounded px-3 py-2 text-white focus:outline-none focus:border-quantum-primary resize-none"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveCircuit}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 bg-quantum-primary text-black font-semibold px-4 py-2 rounded hover:opacity-90 transition disabled:opacity-50"
                >
                  <Save size={18} />
                  Save Circuit
                </button>
                <button
                  onClick={() => {
                    setShowSaveForm(false);
                    setNewName('');
                    setNewDesc('');
                  }}
                  className="flex-1 bg-dark-200 hover:bg-dark-300 text-gray-300 px-4 py-2 rounded transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => setShowSaveForm(true)}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-quantum-primary to-quantum-secondary text-dark-300 font-semibold px-4 py-3 rounded hover:opacity-90 transition"
              >
                <Save size={18} />
                Save Current Circuit
              </button>

              <div className="border-t border-dark-300 pt-4">
                <h3 className="text-lg font-semibold text-white mb-4">Saved Circuits</h3>
                {loading && !experiments.length ? (
                  <p className="text-gray-400">Loading...</p>
                ) : experiments.length === 0 ? (
                  <p className="text-gray-400">No saved circuits yet</p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {experiments.map((exp) => (
                      <div
                        key={exp.id}
                        className="bg-dark-200 border border-dark-300 rounded p-3 flex items-center justify-between hover:border-quantum-primary transition"
                      >
                        <div className="flex-1">
                          <p className="text-white font-semibold">{exp.name}</p>
                          {exp.description && (
                            <p className="text-xs text-gray-400">{exp.description}</p>
                          )}
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(exp.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex gap-2 ml-2">
                          <button
                            onClick={() => handleLoadCircuit(exp)}
                            className="p-2 bg-blue-600 hover:bg-blue-700 rounded text-white transition"
                            title="Load"
                          >
                            <Upload size={16} />
                          </button>
                          <button
                            onClick={() => handleDuplicateCircuit(exp)}
                            className="p-2 bg-purple-600 hover:bg-purple-700 rounded text-white transition"
                            title="Duplicate"
                          >
                            <Copy size={16} />
                          </button>
                          <button
<<<<<<< HEAD
=======
                            onClick={() => handleShareCircuit(exp)}
                            className={`p-2 ${exp.is_shared ? 'bg-green-600 hover:bg-green-700' : 'bg-cyan-600 hover:bg-cyan-700'} rounded text-white transition`}
                            title={exp.is_shared ? 'Disable sharing' : 'Copy share link'}
                          >
                            <Share2 size={16} />
                          </button>
                          <button
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
                            onClick={() => handleDeleteCircuit(exp.id)}
                            className="p-2 bg-red-600 hover:bg-red-700 rounded text-white transition"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
