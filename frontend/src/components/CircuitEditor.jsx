import React, { useState } from 'react';
import { Trash2, Plus, Minus, ChevronDown, Play } from 'lucide-react';
import { isParameterizedGate, isControlledGate } from '../services/gateDefinitions';

export default function CircuitEditor({
  numQubits,
  gates,
  onAddGate,
  onRemoveGate,
  onParameterChange,
  onNumQubitsChange,
  executingGateIds = new Set(),
  currentExecutionStep = null,
}) {
  const [maxTimeSteps, setMaxTimeSteps] = useState(8);
  const [expandedQubit, setExpandedQubit] = useState(null);
  const [draggedGate, setDraggedGate] = useState(null);
  const [dragOverPosition, setDragOverPosition] = useState(null);
  const numClassicalBits = numQubits;

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setDragOverPosition({
      qubit: e.currentTarget.dataset.qubit,
      timeStep: e.currentTarget.dataset.timestep
    });
  };

  const handleDragLeave = () => {
    setDragOverPosition(null);
  };

  const handleDrop = (e, qubit, timeStep) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const gateData = JSON.parse(e.dataTransfer.getData('gateData'));
      
      const existingGate = gates.find(
        g => g.target === qubit && g.timeStep === timeStep
      );
      
      if (existingGate) {
        onRemoveGate(existingGate.id);
      }
      
      onAddGate(gateData, qubit, timeStep);
    } catch (error) {
      console.error('Drop error:', error);
    }
    setDragOverPosition(null);
  };

  const getGatesForQubit = (qubit) => {
    return gates.filter(g => g.target === qubit);
  };

  const handleAddQubit = () => {
    onNumQubitsChange(numQubits + 1);
  };

  const handleRemoveQubit = () => {
    if (numQubits > 1) {
      const gatesOnLastQubit = gates.filter(g => g.target === numQubits - 1);
      gatesOnLastQubit.forEach(g => onRemoveGate(g.id));
      onNumQubitsChange(numQubits - 1);
    }
  };

  const handleExpandQubit = (qubit) => {
    setExpandedQubit(expandedQubit === qubit ? null : qubit);
  };

  return (
    <div className="flex-1 bg-dark-100 border border-dark-300 rounded-lg overflow-hidden flex flex-col">

      <div className="bg-dark-200 px-6 py-4 border-b border-dark-300">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-quantum-primary mb-1">Circuit</h2>
            <p className="text-xs text-gray-400">
              {numQubits} Qubit{numQubits !== 1 ? 's' : ''} • {numClassicalBits} Classical Bit{numClassicalBits !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {currentExecutionStep !== null && (
              <div className="flex items-center gap-2">
                <Play size={16} className="text-quantum-primary animate-pulse" />
                <span className="text-xs font-mono text-quantum-primary">
                  Executing: t{currentExecutionStep}
                </span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={handleAddQubit}
                className="p-2 rounded bg-dark-300 hover:bg-dark-400 text-gray-300 hover:text-quantum-primary transition"
              >
                <Plus size={18} />
              </button>

              <button
                onClick={handleRemoveQubit}
                disabled={numQubits <= 1}
                className="p-2 rounded bg-dark-300 hover:bg-dark-400 text-gray-300 hover:text-red-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Minus size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="p-6">

          <div className="flex items-start gap-2 mb-6">
            <div className="w-32 flex-shrink-0" />
            <div className="flex gap-2 items-start">
              {Array.from({ length: maxTimeSteps }).map((_, t) => (
                <div key={t} className="w-24 h-10 bg-dark-200 rounded border border-dark-300 flex flex-col items-center justify-center">
                  <div className="text-xs font-bold text-gray-400">t</div>
                  <div className="text-sm font-mono font-bold text-quantum-primary">{t}</div>
                </div>
              ))}
              <button
                onClick={() => setMaxTimeSteps(maxTimeSteps + 4)}
                className="w-10 h-10 bg-dark-200 hover:bg-dark-300 rounded border border-dashed border-dark-300 flex items-center justify-center transition"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {Array.from({ length: numQubits }).map((_, qubit) => (
            <div key={qubit} className="mb-6">

              <div className="flex items-center gap-2 mb-2">
                <div className="w-32 flex-shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleExpandQubit(qubit)}
                      className="p-1 rounded hover:bg-dark-300 transition"
                    >
                      <ChevronDown
                        size={18}
                        className={`text-quantum-primary transition ${
                          expandedQubit === qubit ? '' : '-rotate-90'
                        }`}
                      />
                    </button>

                    <span className="font-mono font-bold text-quantum-primary text-lg">
                      q[{qubit}]
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-32 flex-shrink-0 h-12 flex items-center">
                  <div className="w-full h-0.5 bg-gradient-to-r from-quantum-primary to-transparent"></div>
                </div>

                <div className="flex gap-2 items-center">
                  {Array.from({ length: maxTimeSteps }).map((_, timeStep) => {

                    const gateAtPosition = gates.find(
                      g => g.target === qubit && g.timeStep === timeStep
                    );

                    const isDropZoneActive =
                      dragOverPosition?.qubit === String(qubit) &&
                      dragOverPosition?.timeStep === String(timeStep);

                    return (
                      <div
                        key={timeStep}
                        data-qubit={qubit}
                        data-timestep={timeStep}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, qubit, timeStep)}
                        className={`w-24 h-12 rounded transition cursor-copy flex items-center justify-center relative ${
                          isDropZoneActive
                            ? 'bg-quantum-primary/20 border-2 border-quantum-primary'
                            : 'bg-dark-200 border border-dark-300'
                        }`}
                      >

                        {gateAtPosition ? (
                          <GateCell
                            gate={gateAtPosition}
                            onRemove={onRemoveGate}
                            onParameterChange={onParameterChange}
                          />
                        ) : (
                          <div className="text-center">
                            <div className="w-0.5 h-6 bg-gray-600 mx-auto" />
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              </div>

              {qubit === numQubits - 1 && (
                <div className="mt-6 flex items-center gap-2">

                  <div className="w-32 flex-shrink-0 h-12 flex items-center">
                    <span className="font-mono font-bold text-gray-400 text-lg">
                      c[{qubit}]
                    </span>
                  </div>

                  <div className="flex gap-2 items-center">
                    {Array.from({ length: maxTimeSteps }).map((_, timeStep) => (
                      <div
                        key={timeStep}
                        className="w-24 h-12 bg-dark-300 border border-dark-400 rounded flex items-center justify-center"
                      >
                        <div className="w-0.5 h-6 bg-gray-500 mx-auto" />
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}

function GateCell({ gate, onRemove, onParameterChange, isExecuting = false }) {

  const [showParameterInput, setShowParameterInput] = useState(false);
  const [paramValue, setParamValue] = useState(gate.parameter || 0);

  const gateColorMap = {
    h: 'bg-blue-600',
    x: 'bg-red-600',
    y: 'bg-yellow-600',
    z: 'bg-purple-600',
    s: 'bg-green-600',
    t: 'bg-indigo-600',
    rx: 'bg-orange-500',
    ry: 'bg-orange-500',
    rz: 'bg-orange-500',
    cx: 'bg-cyan-600',
    cz: 'bg-cyan-600',
    swap: 'bg-pink-600',
    measure: 'bg-gray-600',
  };

  const gateLabels = {
    h: 'H',
    x: 'X',
    y: 'Y',
    z: 'Z',
    s: 'S',
    t: 'T',
    rx: 'RX',
    ry: 'RY',
    rz: 'RZ',
    cx: 'CX',
    cz: 'CZ',
    swap: 'SW',
    measure: 'M',
  };

  const handleParameterChange = (e) => {
    const newValue = parseFloat(e.target.value);
    setParamValue(newValue);
    onParameterChange(gate.id, newValue);
  };

  return (
    <div className="relative group w-full h-full flex items-center justify-center">

      <button
        onClick={() => {
          if (isParameterizedGate(gate.gate)) {
            setShowParameterInput(!showParameterInput);
          }
        }}
        className={`${gateColorMap[gate.gate]} text-white font-mono font-bold px-3 py-2 rounded text-sm w-full h-full flex items-center justify-center`}
      >
        {gateLabels[gate.gate] || gate.gate}
      </button>

      <button
        onClick={() => onRemove(gate.id)}
        className="absolute -top-3 -right-3 bg-red-600 rounded-full p-1"
      >
        <Trash2 size={12} />
      </button>

      {showParameterInput && isParameterizedGate(gate.gate) && (
        <div className="absolute top-full mt-2 bg-dark-200 border border-quantum-primary rounded p-2 z-20">

          <input
            type="number"
            value={paramValue}
            onChange={handleParameterChange}
            step="0.01"
            className="bg-dark-300 border border-dark-400 rounded px-2 py-1 text-xs text-white w-16 font-mono"
          />

          <div className="text-xs text-gray-400 mt-1 text-center">
            radians
          </div>

        </div>
      )}

    </div>
  );
}