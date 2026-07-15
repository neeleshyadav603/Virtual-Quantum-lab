import React, { useState } from 'react';
import { Menu, LogOut, Settings, User, Save, Upload, Download, Play, Cpu, Database } from 'lucide-react';
import ExportDialog from './ExportDialog';
import CircuitManager from './CircuitManager';

export default function Header({ user, onLogout, onSave, onLoad, onRun, numQubits, gates, circuitName, onLoadCircuit }) {

  const [showMenu, setShowMenu] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showCircuitManager, setShowCircuitManager] = useState(false);
  const [currentCircuitName, setCurrentCircuitName] = useState(circuitName || 'My Quantum Circuit');

  return (
    <header className="bg-dark-100 border-b border-dark-300 px-6 py-4">
      <div className="flex items-center justify-between max-w-full">

        {/* Left - Logo */}
        <div className="flex items-center gap-3">
          <div className="text-2xl">🚀</div>
          <div>
            <h1 className="text-xl font-bold text-white">Virtual Quantum Lab</h1>
            <p className="text-xs text-gray-500">v2.0 - Circuit Designer</p>
          </div>
        </div>

        {/* Center - Project info */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Untitled Circuit"
            value={currentCircuitName}
            onChange={(e) => setCurrentCircuitName(e.target.value)}
            className="bg-dark-200 border border-dark-300 rounded px-3 py-1.5 text-white text-sm focus:outline-none focus:border-quantum-primary"
          />
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-4">

          {/* ---------------- NEW BUTTONS ---------------- */}

          {/* Setup Button */}
          <button
            className="flex items-center gap-2 px-4 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition"
          >
            <Cpu size={18} />
            Setup
          </button>

          {/* Run Button */}
          <button
            onClick={onRun}
            className="flex items-center gap-2 px-5 py-2 bg-quantum-primary text-black font-semibold rounded hover:opacity-90 transition"
          >
            <Play size={18} />
            Run
          </button>

          {/* ---------------- EXISTING BUTTONS ---------------- */}

          {/* Save/Load Circuit Manager */}
          <button
            onClick={() => setShowCircuitManager(true)}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition"
          >
            <Database size={18} />
            Circuits
          </button>

          {/* Save */}
          <button
            onClick={onSave}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition"
          >
            <Save size={18} />
            Save
          </button>

          {/* Load */}
          <button
            onClick={onLoad}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition"
          >
            <Upload size={18} />
            Load
          </button>

          {/* Export */}
          <button
            onClick={() => setShowExportDialog(true)}
            className="flex items-center gap-2 px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded text-gray-300 hover:text-white text-sm transition"
          >
            <Download size={18} />
            Export
          </button>

          {/* User Menu */}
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

                <button className="w-full text-left px-4 py-2 text-gray-300 hover:bg-dark-300 hover:text-white text-sm flex items-center gap-2">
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

        </div>

      </div>

      {/* Export Dialog */}
      <ExportDialog
        isOpen={showExportDialog}
        onClose={() => setShowExportDialog(false)}
        circuitName={currentCircuitName}
        numQubits={numQubits}
        gates={gates}
      />

      {/* Circuit Manager */}
      <CircuitManager
        isOpen={showCircuitManager}
        onClose={() => setShowCircuitManager(false)}
        circuitData={{ numQubits, gates }}
        onLoadCircuit={onLoadCircuit}
      />
    </header>
  );
}