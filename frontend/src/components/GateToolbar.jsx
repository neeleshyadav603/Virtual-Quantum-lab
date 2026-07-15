import React from 'react';
import { GATES } from '../services/gateDefinitions';
<<<<<<< HEAD
import { ChevronDown, Info } from 'lucide-react';

export default function GateToolbar({ onGateSelect }) {
  const [expandedCategory, setExpandedCategory] = React.useState('single');
  const [hoveredGate, setHoveredGate] = React.useState(null);
=======
import { ALGORITHM_TEMPLATES, cloneTemplate, describeCircuitTemplate } from '../services/templates';
import { BookOpen, ChevronDown, Play, Pointer, Sparkles, X } from 'lucide-react';

export default function GateToolbar({
  onGateSelect,
  selectedGateName,
  onLoadAlgorithm,
  onRunAlgorithm,
  isSimulating = false,
}) {
  const [expandedCategory, setExpandedCategory] = React.useState('single');
  const [hoveredGate, setHoveredGate] = React.useState(null);
  const [expandedAlgorithmId, setExpandedAlgorithmId] = React.useState(null);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
<<<<<<< HEAD
    <div className="w-56 bg-dark-100 border-r border-dark-300 overflow-y-auto p-4 flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-quantum-primary mb-1">Gate Library</h2>
        <p className="text-xs text-gray-400">Drag gates to circuit</p>
      </div>

      {/* Single Qubit Gates */}
=======
    <div className="w-72 shrink-0 bg-dark-100 border-r border-dark-300 overflow-y-auto p-4 flex flex-col">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-quantum-primary mb-1">Gate Library</h2>
        <p className="text-xs text-gray-400">Click to arm a gate or drag it into the composer.</p>
      </div>

      <div className="mb-4 bg-dark-200 border border-dark-300 rounded p-3 text-xs text-gray-300">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Pointer size={14} className="text-quantum-primary" />
            <span>
              {selectedGateName ? `Armed: ${selectedGateName.toUpperCase()}` : 'No gate armed'}
            </span>
          </div>

          {selectedGateName && (
            <button
              onClick={() => onGateSelect(null)}
              className="p-1 rounded hover:bg-dark-300 transition"
              title="Clear selected gate"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      <GateCategory
        title="Single Qubit"
        category="single"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.single}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
<<<<<<< HEAD
      />

      {/* Rotation Gates */}
=======
        onGateSelect={onGateSelect}
        selectedGateName={selectedGateName}
      />

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      <GateCategory
        title="Rotation"
        category="rotation"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.rotation}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
<<<<<<< HEAD
      />

      {/* Multi-Qubit Gates */}
=======
        onGateSelect={onGateSelect}
        selectedGateName={selectedGateName}
      />

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      <GateCategory
        title="Multi-Qubit"
        category="multi"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.multi}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
<<<<<<< HEAD
      />

      {/* Measurement */}
=======
        onGateSelect={onGateSelect}
        selectedGateName={selectedGateName}
      />

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      <GateCategory
        title="Measurement"
        category="measurement"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.measurement}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
<<<<<<< HEAD
      />
=======
        onGateSelect={onGateSelect}
        selectedGateName={selectedGateName}
      />

      <div className="mt-3 pt-5 border-t border-dark-300">
        <div className="mb-4">
          <div className="flex items-center gap-2 text-quantum-primary font-semibold">
            <Sparkles size={16} />
            <h3 className="text-sm uppercase tracking-[0.18em]">Algorithm Library</h3>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Prebuilt quantum algorithms. Loading an algorithm replaces the current composer state.
          </p>
        </div>

        <div className="space-y-3">
          {ALGORITHM_TEMPLATES.map((template) => (
            <AlgorithmCard
              key={template.id}
              template={template}
              isExpanded={expandedAlgorithmId === template.id}
              isSimulating={isSimulating}
              onToggleExplanation={() => {
                setExpandedAlgorithmId((current) => (current === template.id ? null : template.id));
              }}
              onLoad={() => onLoadAlgorithm?.(cloneTemplate(template))}
              onRun={() => onRunAlgorithm?.(cloneTemplate(template))}
            />
          ))}
        </div>
      </div>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    </div>
  );
}

function GateCategory({
  title,
  category,
  expandedCategory,
  onToggle,
  gates,
  hoveredGate,
  onHover,
<<<<<<< HEAD
=======
  onGateSelect,
  selectedGateName,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
}) {
  return (
    <div className="mb-4">
      <button
        onClick={() => onToggle(category)}
        className="w-full flex items-center justify-between px-3 py-2 bg-dark-200 hover:bg-dark-300 rounded transition mb-2"
      >
        <span className="font-semibold text-sm">{title}</span>
        <ChevronDown
          size={16}
          className={`transition ${expandedCategory === category ? 'rotate-180' : ''}`}
        />
      </button>
      {expandedCategory === category && (
        <div className="grid grid-cols-2 gap-2">
          {gates.map((gate) => (
            <GateButton
              key={gate.name}
              gate={gate}
              isHovered={hoveredGate === gate.name}
              onHover={onHover}
<<<<<<< HEAD
=======
              onGateSelect={onGateSelect}
              isSelected={selectedGateName === gate.name}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            />
          ))}
        </div>
      )}
    </div>
  );
}

<<<<<<< HEAD
function GateButton({ gate, isHovered, onHover, onGateSelect }) {
  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('gateData', JSON.stringify(gate));
    
    // Create a custom drag image
=======
function GateButton({ gate, isHovered, onHover, onGateSelect, isSelected }) {
  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('gateData', JSON.stringify(gate));

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    const dragImage = document.createElement('div');
    dragImage.className = 'bg-blue-600 text-white px-3 py-2 rounded font-bold text-sm';
    dragImage.textContent = gate.label;
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.style.opacity = '0.8';
    document.body.appendChild(dragImage);
<<<<<<< HEAD
    
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    
=======

    e.dataTransfer.setDragImage(dragImage, 0, 0);

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    setTimeout(() => document.body.removeChild(dragImage), 0);
  };

  const gateColorMap = {
    h: 'bg-blue-600 hover:bg-blue-700',
    x: 'bg-red-600 hover:bg-red-700',
    y: 'bg-yellow-600 hover:bg-yellow-700',
    z: 'bg-purple-600 hover:bg-purple-700',
    s: 'bg-green-600 hover:bg-green-700',
    t: 'bg-indigo-600 hover:bg-indigo-700',
    rx: 'bg-orange-500 hover:bg-orange-600',
    ry: 'bg-orange-500 hover:bg-orange-600',
    rz: 'bg-orange-500 hover:bg-orange-600',
    cx: 'bg-cyan-600 hover:bg-cyan-700',
    cz: 'bg-cyan-600 hover:bg-cyan-700',
    swap: 'bg-pink-600 hover:bg-pink-700',
<<<<<<< HEAD
=======
    ccx: 'bg-teal-600 hover:bg-teal-700',
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    measure: 'bg-gray-600 hover:bg-gray-700',
  };

  return (
    <button
      draggable
<<<<<<< HEAD
      onDragStart={handleDragStart}
      onMouseEnter={() => onHover(gate.name)}
      onMouseLeave={() => onHover(null)}
      className={`${gateColorMap[gate.name] || 'bg-gray-600 hover:bg-gray-700'} p-2 rounded font-mono font-bold text-sm text-white transition transform hover:scale-110 cursor-grab active:cursor-grabbing shadow-lg`}
=======
      onClick={() => onGateSelect?.(isSelected ? null : gate)}
      onDragStart={handleDragStart}
      onMouseEnter={() => onHover(gate.name)}
      onMouseLeave={() => onHover(null)}
      className={`${gateColorMap[gate.name] || 'bg-gray-600 hover:bg-gray-700'} ${
        isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-dark-100' : ''
      } ${isHovered ? 'scale-105' : ''} p-2 rounded font-mono font-bold text-sm text-white transition transform hover:scale-105 cursor-grab active:cursor-grabbing shadow-lg`}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      title={gate.tooltip || gate.name}
    >
      {gate.label}
    </button>
  );
}
<<<<<<< HEAD
=======

function AlgorithmCard({
  template,
  isExpanded,
  isSimulating,
  onToggleExplanation,
  onLoad,
  onRun,
}) {
  return (
    <div className="bg-dark-200 border border-dark-300 rounded-lg p-3 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-white leading-tight">{template.name}</h4>
          <p className="text-xs text-gray-400 mt-1">{template.description}</p>
        </div>
        <span className="text-[10px] uppercase tracking-[0.16em] text-quantum-primary bg-quantum-primary/10 rounded-full px-2 py-1">
          {template.difficulty}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
        <div className="rounded bg-dark-300 px-2 py-2">
          <div className="text-gray-500 uppercase tracking-wide">Purpose</div>
          <div className="text-gray-200 mt-1 leading-relaxed">{template.purpose}</div>
        </div>
        <div className="rounded bg-dark-300 px-2 py-2">
          <div className="text-gray-500 uppercase tracking-wide">Qubits</div>
          <div className="text-quantum-primary mt-1 font-mono">{template.qubits}</div>
        </div>
      </div>

      <div className="mt-3 rounded border border-dark-300 bg-dark-300/60 px-3 py-2">
        <div className="text-[10px] uppercase tracking-[0.16em] text-gray-500">Predefined Circuit Template</div>
        <pre className="mt-2 text-[11px] leading-relaxed text-gray-300 font-mono whitespace-pre-wrap break-words">
          {describeCircuitTemplate(template)}
        </pre>
      </div>

      {isExpanded && (
        <div className="mt-3 rounded border border-quantum-primary/30 bg-quantum-primary/5 px-3 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-quantum-primary">
            <BookOpen size={14} />
            Explain Algorithm
          </div>
          <p className="text-xs text-gray-300 leading-relaxed mt-2">{template.explanation}</p>
        </div>
      )}

      <div className="mt-3 grid grid-cols-1 gap-2">
        <button
          type="button"
          onClick={onLoad}
          className="w-full rounded-md border border-dark-300 bg-dark-300 px-3 py-2 text-xs font-semibold text-gray-200 transition hover:border-quantum-primary hover:text-white"
        >
          Load Circuit
        </button>
        <button
          type="button"
          onClick={onRun}
          disabled={isSimulating}
          className="w-full rounded-md bg-quantum-primary px-3 py-2 text-xs font-semibold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="inline-flex items-center justify-center gap-2">
            <Play size={14} />
            {isSimulating ? 'Running...' : 'Run Simulation'}
          </span>
        </button>
        <button
          type="button"
          onClick={onToggleExplanation}
          className="w-full rounded-md border border-dark-300 bg-transparent px-3 py-2 text-xs font-semibold text-gray-300 transition hover:border-quantum-primary hover:text-white"
        >
          {isExpanded ? 'Hide Explanation' : 'Explain Algorithm'}
        </button>
      </div>
    </div>
  );
}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
