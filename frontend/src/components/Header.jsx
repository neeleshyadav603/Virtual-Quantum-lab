import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  Menu,
  LogOut,
  Settings,
  User,
  Download,
  Play,
  Cpu,
  Database,
  History,
  Trash2,
} from 'lucide-react';

const ExportDialog = lazy(() => import('./ExportDialog'));
const CircuitManager = lazy(() => import('./CircuitManager'));
const HistoryDashboard = lazy(() => import('./HistoryDashboard'));

export default function Header({
  isAuthenticated = true,
  isReadOnly = false,
  user,
  onLogout,
  onRun,
  onClearCircuit,
  numQubits,
  gates,
  circuitName,
  onCircuitNameChange,
  numShots,
  useNoise,
  noiseModel,
  onShotsChange,
  onNoiseChange,
  onNoiseModelChange,
  onLoadCircuit,
}) {

  const [showMenu, setShowMenu] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showCircuitManager, setShowCircuitManager] = useState(false);
  const [showHistoryDashboard, setShowHistoryDashboard] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [currentCircuitName, setCurrentCircuitName] = useState(circuitName || 'My Quantum Circuit');

  useEffect(() => {
    setCurrentCircuitName(circuitName || 'My Quantum Circuit');
  }, [circuitName]);

  const authActionDisabled = !isAuthenticated;
  const editorActionDisabled = !isAuthenticated || isReadOnly;

  return (
    <header className="bg-dark-100 border-b border-dark-300 px-6 py-4">
      <div className="flex items-center justify-between max-w-full">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-mono text-quantum-primary">Q</div>
          <div>
            <h1 className="text-xl font-bold text-white">Virtual Quantum Lab</h1>
            <p className="text-xs text-gray-500">Production composer with authenticated experiment history</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Untitled Circuit"
            value={currentCircuitName}
            readOnly={isReadOnly}
            onChange={(e) => {
              setCurrentCircuitName(e.target.value);
              onCircuitNameChange?.(e.target.value);
            }}
            className="bg-dark-200 border border-dark-300 rounded px-3 py-1.5 text-white text-sm focus:outline-none focus:border-quantum-primary read-only:opacity-70"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSetup(!showSetup)}
            disabled={authActionDisabled}
            className="flex items-center gap-2 px-4 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Cpu size={18} />
            Setup
          </button>

          <button
            onClick={() => setShowCircuitManager(true)}
            disabled={authActionDisabled}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Database size={18} />
            Circuits
          </button>

          <button
            onClick={() => setShowHistoryDashboard(true)}
            disabled={authActionDisabled}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <History size={18} />
            History
          </button>

          <button
            onClick={onClearCircuit}
            disabled={editorActionDisabled}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Trash2 size={18} />
            Clear
          </button>

          <button
            onClick={() => setShowExportDialog(true)}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition"
          >
            <Download size={18} />
            Export
          </button>

          <button
            onClick={onRun}
            disabled={authActionDisabled}
            className="flex items-center gap-2 px-5 py-2 bg-quantum-primary text-black font-semibold rounded hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Play size={18} />
            Run
          </button>

          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white transition"
              >
                <User size={18} />
                <span className="text-sm font-medium">
                  {user?.username || 'User'}
                </span>
                <Menu size={16} />
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-dark-200 border border-dark-300 rounded-lg shadow-lg z-50">
                  <div className="px-4 py-3 border-b border-dark-300">
                    <p className="text-sm text-gray-300 font-semibold">
                      {user?.full_name || user?.username}
                    </p>
                    <p className="text-xs text-gray-500">
                      {user?.email}
                    </p>
                  </div>

                  <button className="w-full text-left px-4 py-2 text-gray-300 hover:bg-dark-300 hover:text-white text-sm flex items-center gap-2">
                    <Settings size={16} />
                    Settings
                  </button>

                  <button className="w-full text-left px-4 py-2 text-gray-300 hover:bg-dark-300 hover:text-white text-sm flex items-center gap-2" type="button">
                    <User size={16} />
                    Profile
                  </button>

                  <button
                    onClick={() => {
                      setShowMenu(false);
                      onLogout();
                    }}
                    className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-900/30 text-sm flex items-center gap-2 border-t border-dark-300"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="px-3 py-2 rounded bg-dark-200 text-xs font-semibold text-quantum-primary">
              Shared View
            </div>
          )}
        </div>
      </div>

      {showSetup && (
        <div className="mt-4 bg-dark-200 border border-dark-300 rounded p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <label className="text-xs text-gray-400">
            Shots
            <input
              type="number"
              min="1"
              max="100000"
              value={numShots}
              onChange={(e) => onShotsChange?.(parseInt(e.target.value || '1024', 10))}
              className="mt-2 w-full bg-dark-300 border border-dark-300 rounded px-3 py-2 text-white text-sm"
            />
          </label>

          <label className="flex items-center gap-3 text-sm text-gray-300 bg-dark-300 rounded px-3 py-2 h-11">
            <input
              type="checkbox"
              checked={useNoise}
              onChange={(e) => onNoiseChange?.(e.target.checked)}
            />
            Enable noise model
          </label>

          <label className="text-xs text-gray-400">
            Noise channel
            <select
              value={noiseModel}
              onChange={(e) => onNoiseModelChange?.(e.target.value)}
              disabled={!useNoise}
              className="mt-2 w-full bg-dark-300 border border-dark-300 rounded px-3 py-2 text-white text-sm disabled:opacity-50"
            >
              <option value="depolarizing">Depolarizing</option>
              <option value="bit_flip">Bit flip</option>
              <option value="phase_flip">Phase flip</option>
            </select>
          </label>
        </div>
      )}

      <Suspense fallback={null}>
        {showExportDialog && (
          <ExportDialog
            isOpen={showExportDialog}
            onClose={() => setShowExportDialog(false)}
            circuitName={currentCircuitName}
            numQubits={numQubits}
            gates={gates}
          />
        )}

        {showCircuitManager && (
          <CircuitManager
            isOpen={showCircuitManager}
            onClose={() => setShowCircuitManager(false)}
            circuitData={{ numQubits, gates }}
            circuitName={currentCircuitName}
            onLoadCircuit={onLoadCircuit}
          />
        )}

        {showHistoryDashboard && (
          <HistoryDashboard
            isOpen={showHistoryDashboard}
            onClose={() => setShowHistoryDashboard(false)}
            onLoadCircuit={onLoadCircuit}
          />
        )}
      </Suspense>
    </header>
  );
}
