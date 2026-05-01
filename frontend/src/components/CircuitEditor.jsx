import React, { useEffect, useMemo, useState } from 'react';
import { Minus, Play, Plus, RotateCcw, Sparkles } from 'lucide-react';

import { getControlsRequired, isParameterizedGate } from '../services/gateDefinitions';
import {
  getGateLabel,
  getGateQubits,
  getMaxTimeStep,
  normalizeControls,
  sortGates,
} from '../services/circuitUtils';

const MIN_LAYERS = 8;

export default function CircuitEditor({
  numQubits,
  gates,
  onAddGate,
  onRemoveGate,
  onParameterChange,
  onNumQubitsChange,
  onClearCircuit,
  executingGateIds = new Set(),
  currentExecutionStep = null,
  selectedGateTemplate = null,
  onSelectedGateChange,
  selectedTimeStep = 0,
  onTimeStepSelect,
  readOnly = false,
}) {
  const [layerCount, setLayerCount] = useState(MIN_LAYERS);
  const [dragOverCell, setDragOverCell] = useState(null);
  const [pendingPlacement, setPendingPlacement] = useState(null);
  const [pendingControls, setPendingControls] = useState([]);

  const sortedGates = useMemo(() => sortGates(gates), [gates]);
  const minimumLayers = Math.max(MIN_LAYERS, getMaxTimeStep(gates) + 2);

  useEffect(() => {
    setLayerCount((current) => Math.max(current, minimumLayers));
  }, [minimumLayers]);

  const targetGateMap = useMemo(() => {
    const entries = new Map();
    sortedGates.forEach((gate) => {
      entries.set(`${gate.target}:${gate.timeStep ?? 0}`, gate);
    });
    return entries;
  }, [sortedGates]);

  const spanningGateMap = useMemo(() => {
    const entries = new Map();

    sortedGates.forEach((gate) => {
      const controls = normalizeControls(gate);
      if (!controls.length) {
        return;
      }

      const qubits = getGateQubits(gate);
      const min = Math.min(...qubits);
      const max = Math.max(...qubits);

      for (let qubit = min; qubit <= max; qubit += 1) {
        entries.set(`${qubit}:${gate.timeStep ?? 0}`, gate);
      }
    });

    return entries;
  }, [sortedGates]);

  const layers = useMemo(() => Array.from({ length: layerCount }, (_, index) => index), [layerCount]);

  const beginPlacement = (gateTemplate, target, timeStep) => {
    if (readOnly) {
      return;
    }

    const controlsRequired = getControlsRequired(gateTemplate.name);
    onTimeStepSelect?.(timeStep);

    if (controlsRequired > 0) {
      setPendingPlacement({
        gateTemplate,
        target,
        timeStep,
        controlsRequired,
      });
      setPendingControls([]);
      return;
    }

    placeGate(gateTemplate, target, timeStep, []);
  };

  const placeGate = (gateTemplate, target, timeStep, controls) => {
    const occupiedQubits = [target, ...controls];
    onAddGate(gateTemplate, target, timeStep, {
      controls,
      replaceQubits: occupiedQubits,
    });
  };

  const placePendingGate = () => {
    if (!pendingPlacement || pendingControls.length !== pendingPlacement.controlsRequired) {
      return;
    }

    placeGate(
      pendingPlacement.gateTemplate,
      pendingPlacement.target,
      pendingPlacement.timeStep,
      pendingControls
    );

    setPendingPlacement(null);
    setPendingControls([]);
  };

  const handleCellClick = (qubit, timeStep) => {
    onTimeStepSelect?.(timeStep);
    if (!readOnly && selectedGateTemplate) {
      beginPlacement(selectedGateTemplate, qubit, timeStep);
    }
  };

  const handleDragOver = (event, qubit, timeStep) => {
    if (readOnly) {
      return;
    }

    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    setDragOverCell(`${qubit}:${timeStep}`);
  };

  const handleDrop = (event, qubit, timeStep) => {
    if (readOnly) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    try {
      const gateData = JSON.parse(event.dataTransfer.getData('gateData'));
      beginPlacement(gateData, qubit, timeStep);
      onSelectedGateChange?.(gateData);
    } catch (error) {
      console.error('Drop error:', error);
    } finally {
      setDragOverCell(null);
    }
  };

  const handleAddQubit = () => {
    onNumQubitsChange(numQubits + 1);
  };

  const handleRemoveQubit = () => {
    if (numQubits > 1) {
      onNumQubitsChange(numQubits - 1);
    }
  };

  return (
    <div className="flex-1 bg-dark-100 border border-dark-300 rounded-lg overflow-hidden flex flex-col relative">
      <div className="bg-dark-200 px-6 py-4 border-b border-dark-300">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-lg font-bold text-quantum-primary">Circuit Composer</h2>
            <p className="text-xs text-gray-400 mt-1">
              Grid layout with qubits on rows and layers on columns. Click an armed gate or drag one from the library.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {currentExecutionStep !== null && (
              <div className="flex items-center gap-2 px-3 py-2 rounded bg-dark-300 text-xs text-quantum-primary">
                <Play size={14} className="animate-pulse" />
                Executing layer {currentExecutionStep}
              </div>
            )}

            <button
              onClick={() => setLayerCount((current) => current + 2)}
              disabled={readOnly}
              className="p-2 rounded bg-dark-300 hover:bg-dark-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
              title="Add layers"
            >
              <Plus size={18} />
            </button>

            <button
              onClick={() => setLayerCount((current) => Math.max(minimumLayers, current - 2))}
              disabled={readOnly || layerCount <= minimumLayers}
              className="p-2 rounded bg-dark-300 hover:bg-dark-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
              title="Remove empty layers"
            >
              <Minus size={18} />
            </button>

            <button
              onClick={handleAddQubit}
              disabled={readOnly}
              className="p-2 rounded bg-dark-300 hover:bg-dark-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
              title="Add qubit"
            >
              <Plus size={18} />
            </button>

            <button
              onClick={handleRemoveQubit}
              disabled={readOnly || numQubits <= 1}
              className="p-2 rounded bg-dark-300 hover:bg-dark-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
              title="Remove qubit"
            >
              <Minus size={18} />
            </button>

            <button
              onClick={onClearCircuit}
              disabled={readOnly}
              className="p-2 rounded bg-dark-300 hover:bg-dark-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
              title="Clear circuit"
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-dark-300 rounded px-3 py-2 text-xs text-gray-300">
            <div className="text-gray-500 uppercase tracking-wide">Selected Layer</div>
            <div className="mt-1 font-mono text-quantum-primary">t{selectedTimeStep}</div>
          </div>

          <div className="bg-dark-300 rounded px-3 py-2 text-xs text-gray-300">
            <div className="text-gray-500 uppercase tracking-wide">Active Tool</div>
            <div className="mt-1 font-mono text-quantum-primary">
              {selectedGateTemplate ? selectedGateTemplate.label : 'Pointer'}
            </div>
          </div>

          <div className="bg-dark-300 rounded px-3 py-2 text-xs text-gray-300">
            <div className="text-gray-500 uppercase tracking-wide">Composer Stats</div>
            <div className="mt-1 font-mono text-quantum-primary">
              {numQubits} qubits | {gates.length} gates | {layerCount} layers
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-dark-300 px-6 py-3 bg-dark-100/80 text-xs text-gray-300 flex items-center gap-2">
        <Sparkles size={14} className="text-quantum-primary" />
        {readOnly
          ? 'Viewing a shared circuit. Sign in to edit, simulate, or save a personal copy.'
          : pendingPlacement
          ? `Pick ${pendingPlacement.controlsRequired} control qubit${pendingPlacement.controlsRequired > 1 ? 's' : ''} for ${pendingPlacement.gateTemplate.label} on q[${pendingPlacement.target}] at t${pendingPlacement.timeStep}.`
          : selectedGateTemplate
            ? `Armed gate ${selectedGateTemplate.label}. Click a cell to snap it into the selected layer.`
            : 'Click a layer header to focus it, then choose a gate from the library.'}
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div
          className="min-w-max"
          style={{
            display: 'grid',
            gridTemplateColumns: `140px repeat(${layerCount}, minmax(92px, 92px))`,
            gap: '10px',
          }}
        >
          <div className="sticky left-0 z-20 bg-dark-100 rounded px-3 py-3 text-xs uppercase tracking-wide text-gray-500">
            Qubits
          </div>

          {layers.map((timeStep) => (
            <button
              key={`header-${timeStep}`}
              onClick={() => onTimeStepSelect?.(timeStep)}
              className={`h-[54px] rounded border text-sm font-mono transition ${
                selectedTimeStep === timeStep
                  ? 'bg-quantum-primary/20 border-quantum-primary text-quantum-primary'
                  : 'bg-dark-200 border-dark-300 text-gray-300 hover:border-dark-400'
              }`}
            >
              t{timeStep}
            </button>
          ))}

          {Array.from({ length: numQubits }).map((_, qubit) => (
            <React.Fragment key={`row-${qubit}`}>
              <div className="sticky left-0 z-20 bg-dark-100 rounded px-3 py-4 border border-dark-300 flex items-center justify-between">
                <span className="font-mono text-quantum-primary font-semibold">q[{qubit}]</span>
                <span className="text-[10px] uppercase tracking-wide text-gray-500">wire</span>
              </div>

              {layers.map((timeStep) => {
                const key = `${qubit}:${timeStep}`;
                const targetGate = targetGateMap.get(key);
                const spanningGate = spanningGateMap.get(key);

                return (
                  <LayerCell
                    key={key}
                    qubit={qubit}
                    timeStep={timeStep}
                    targetGate={targetGate}
                    spanningGate={spanningGate}
                    isActiveLayer={selectedTimeStep === timeStep}
                    isDropActive={dragOverCell === key}
                    isExecuting={Boolean(targetGate && executingGateIds.has(targetGate.id))}
                    onCellClick={handleCellClick}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onDragLeave={() => setDragOverCell(null)}
                    onRemoveGate={onRemoveGate}
                    onParameterChange={onParameterChange}
                  />
                );
              })}
            </React.Fragment>
          ))}

          <div className="sticky left-0 z-20 bg-dark-100 rounded px-3 py-4 border border-dark-300 flex items-center">
            <span className="font-mono text-gray-400 font-semibold">c[...]</span>
          </div>

          {layers.map((timeStep) => (
            <div
              key={`classical-${timeStep}`}
              className={`h-[72px] rounded border flex items-center justify-center ${
                selectedTimeStep === timeStep
                  ? 'border-dark-400 bg-dark-200'
                  : 'border-dark-300 bg-dark-200/70'
              }`}
            >
              <div className="w-full h-px bg-gray-600" />
            </div>
          ))}
        </div>
      </div>

      {pendingPlacement && (
        <ControlSelector
          pendingPlacement={pendingPlacement}
          selectedControls={pendingControls}
          onSelectedControlsChange={setPendingControls}
          numQubits={numQubits}
          onCancel={() => {
            setPendingPlacement(null);
            setPendingControls([]);
          }}
          onPlace={placePendingGate}
        />
      )}
    </div>
  );
}

function LayerCell({
  qubit,
  timeStep,
  targetGate,
  spanningGate,
  isActiveLayer,
  isDropActive,
  isExecuting,
  onCellClick,
  onDragOver,
  onDrop,
  onDragLeave,
  onRemoveGate,
  onParameterChange,
}) {
  const controls = normalizeControls(spanningGate);
  const qubits = spanningGate ? getGateQubits(spanningGate) : [];
  const isRangeConnector = qubits.length > 0
    && qubit >= Math.min(...qubits)
    && qubit <= Math.max(...qubits);
  const isControl = spanningGate && controls.includes(qubit);
  const isSwapEndpoint = isControl && spanningGate?.gate === 'swap';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onCellClick(qubit, timeStep)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onCellClick(qubit, timeStep);
        }
      }}
      onDragOver={(event) => onDragOver(event, qubit, timeStep)}
      onDragLeave={onDragLeave}
      onDrop={(event) => onDrop(event, qubit, timeStep)}
      className={`relative h-[72px] rounded border transition overflow-hidden ${
        isDropActive
          ? 'border-quantum-primary bg-quantum-primary/10'
          : isActiveLayer
            ? 'border-dark-400 bg-dark-200'
            : 'border-dark-300 bg-dark-200/70 hover:border-dark-400'
      }`}
    >
      <div className="absolute left-0 right-0 top-1/2 h-px bg-gray-700" />

      {isRangeConnector && (
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-quantum-primary/70" />
      )}

      <div className="relative z-10 flex items-center justify-center h-full px-2">
        {targetGate ? (
          <GateToken
            gate={targetGate}
            isExecuting={isExecuting}
            onRemove={onRemoveGate}
            onParameterChange={onParameterChange}
          />
        ) : isSwapEndpoint ? (
          <span className="text-2xl font-bold text-quantum-primary">×</span>
        ) : isControl ? (
          <div className="w-4 h-4 rounded-full bg-quantum-primary border-2 border-dark-100 shadow-lg" />
        ) : (
          <span className="text-[10px] uppercase tracking-wide text-gray-600">cell</span>
        )}
      </div>
    </div>
  );
}

function GateToken({ gate, onRemove, onParameterChange, isExecuting }) {
  const [showParameterInput, setShowParameterInput] = useState(false);
  const [parameterValue, setParameterValue] = useState(gate.parameter ?? Math.PI / 4);

  useEffect(() => {
    setParameterValue(gate.parameter ?? Math.PI / 4);
  }, [gate.parameter]);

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
    cx: 'bg-dark-300 border border-quantum-primary text-quantum-primary',
    cz: 'bg-cyan-700',
    swap: 'bg-pink-700',
    ccx: 'bg-dark-300 border border-quantum-primary text-quantum-primary',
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
    cx: '⊕',
    cz: 'CZ',
    swap: '×',
    ccx: '⊕',
    measure: 'M',
  };

  const handleParameterInput = (event) => {
    const nextValue = parseFloat(event.target.value);
    setParameterValue(nextValue);
    onParameterChange(gate.id, nextValue);
  };

  const isControlledTarget = gate.gate === 'cx' || gate.gate === 'ccx';

  return (
    <div className="relative group flex items-center justify-center w-full h-full">
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          if (isParameterizedGate(gate.gate)) {
            setShowParameterInput((current) => !current);
          }
        }}
        className={`relative z-10 w-full h-[54px] rounded-lg text-sm font-mono font-bold transition ${
          gateColorMap[gate.gate] || 'bg-gray-700'
        } ${isExecuting ? 'ring-2 ring-white animate-pulse' : ''}`}
        title={getGateLabel(gate)}
      >
        {isControlledTarget ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-lg leading-none">
              <span className="-mt-0.5">+</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center leading-tight">
            <span>{gateLabels[gate.gate] || String(gate.gate).toUpperCase()}</span>
            {normalizeControls(gate).length > 0 && (
              <span className="text-[10px] opacity-80">
                c:{normalizeControls(gate).join(',')}
              </span>
            )}
          </div>
        )}
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onRemove(gate.id);
        }}
        className="absolute -top-2 -right-2 bg-red-600 rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
        title="Remove gate"
      >
        <Minus size={10} />
      </button>

      {showParameterInput && isParameterizedGate(gate.gate) && (
        <div className="absolute top-full mt-2 z-20 bg-dark-200 border border-quantum-primary rounded p-2 shadow-xl">
          <input
            type="number"
            value={parameterValue}
            onChange={handleParameterInput}
            step="0.01"
            className="bg-dark-300 border border-dark-400 rounded px-2 py-1 text-xs text-white w-24 font-mono"
          />
          <div className="text-[10px] text-gray-400 mt-1 text-center">radians</div>
        </div>
      )}
    </div>
  );
}

function ControlSelector({
  pendingPlacement,
  selectedControls,
  onSelectedControlsChange,
  numQubits,
  onPlace,
  onCancel,
}) {
  const toggleControl = (qubit) => {
    if (qubit === pendingPlacement.target) {
      return;
    }

    if (selectedControls.includes(qubit)) {
      onSelectedControlsChange(selectedControls.filter((value) => value !== qubit));
      return;
    }

    if (selectedControls.length < pendingPlacement.controlsRequired) {
      onSelectedControlsChange([...selectedControls, qubit].sort((left, right) => left - right));
    }
  };

  return (
    <div className="absolute right-6 top-28 z-40 w-80 bg-dark-200 border border-quantum-primary rounded-xl shadow-2xl p-5">
      <h3 className="text-sm font-bold text-quantum-primary">
        {pendingPlacement.gateTemplate.name === 'swap' ? 'Select Partner Qubits' : 'Select Control Qubits'}
      </h3>
      <p className="text-xs text-gray-400 mt-2">
        {pendingPlacement.gateTemplate.label} targets q[{pendingPlacement.target}] at layer t{pendingPlacement.timeStep}.
      </p>

      <div className="grid grid-cols-4 gap-2 mt-4">
        {Array.from({ length: numQubits }).map((_, qubit) => (
          <button
            key={qubit}
            type="button"
            onClick={() => toggleControl(qubit)}
            disabled={qubit === pendingPlacement.target}
            className={`px-3 py-2 rounded text-sm font-mono transition ${
              selectedControls.includes(qubit)
                ? 'bg-quantum-primary text-dark-300'
                : 'bg-dark-300 text-gray-300 hover:text-white'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            q{qubit}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mt-5">
        <button
          type="button"
          onClick={onPlace}
          disabled={selectedControls.length !== pendingPlacement.controlsRequired}
          className="flex-1 bg-quantum-primary text-dark-300 font-semibold py-2 rounded disabled:opacity-50"
        >
          Place Gate
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-dark-300 text-gray-300 hover:text-white py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
