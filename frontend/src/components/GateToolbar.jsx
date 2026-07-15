import React from 'react';
import { GATES } from '../services/gateDefinitions';
import { ChevronDown, Info } from 'lucide-react';

export default function GateToolbar({ onGateSelect }) {
  const [expandedCategory, setExpandedCategory] = React.useState('single');
  const [hoveredGate, setHoveredGate] = React.useState(null);

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="w-56 bg-dark-100 border-r border-dark-300 overflow-y-auto p-4 flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-quantum-primary mb-1">Gate Library</h2>
        <p className="text-xs text-gray-400">Drag gates to circuit</p>
      </div>

      {/* Single Qubit Gates */}
      <GateCategory
        title="Single Qubit"
        category="single"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.single}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
      />

      {/* Rotation Gates */}
      <GateCategory
        title="Rotation"
        category="rotation"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.rotation}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
      />

      {/* Multi-Qubit Gates */}
      <GateCategory
        title="Multi-Qubit"
        category="multi"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.multi}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
      />

      {/* Measurement */}
      <GateCategory
        title="Measurement"
        category="measurement"
        expandedCategory={expandedCategory}
        onToggle={toggleCategory}
        gates={GATES.measurement}
        hoveredGate={hoveredGate}
        onHover={setHoveredGate}
      />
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
            />
          ))}
        </div>
      )}
    </div>
  );
}

function GateButton({ gate, isHovered, onHover, onGateSelect }) {
  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('gateData', JSON.stringify(gate));
    
    // Create a custom drag image
    const dragImage = document.createElement('div');
    dragImage.className = 'bg-blue-600 text-white px-3 py-2 rounded font-bold text-sm';
    dragImage.textContent = gate.label;
    dragImage.style.position = 'absolute';
    dragImage.style.top = '-1000px';
    dragImage.style.opacity = '0.8';
    document.body.appendChild(dragImage);
    
    e.dataTransfer.setDragImage(dragImage, 0, 0);
    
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
    measure: 'bg-gray-600 hover:bg-gray-700',
  };

  return (
    <button
      draggable
      onDragStart={handleDragStart}
      onMouseEnter={() => onHover(gate.name)}
      onMouseLeave={() => onHover(null)}
      className={`${gateColorMap[gate.name] || 'bg-gray-600 hover:bg-gray-700'} p-2 rounded font-mono font-bold text-sm text-white transition transform hover:scale-110 cursor-grab active:cursor-grabbing shadow-lg`}
      title={gate.tooltip || gate.name}
    >
      {gate.label}
    </button>
  );
}
