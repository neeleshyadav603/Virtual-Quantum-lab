import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
<<<<<<< HEAD
=======
import { formatBasisState } from '../services/circuitUtils';
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

/**
 * Enhanced Histogram Component
 * Shows measurement probabilities with color coding
 */
export function EnhancedHistogram({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No measurement data
      </div>
    );
  }

  // Sort by probability (descending)
  const sortedData = [...data].sort((a, b) => parseFloat(b.probability) - parseFloat(a.probability));

  const getColor = (probability) => {
    const prob = parseFloat(probability);
    if (prob > 0.5) return '#06b6d4'; // cyan
    if (prob > 0.25) return '#3b82f6'; // blue
    if (prob > 0.1) return '#8b5cf6'; // purple
    return '#ec4899'; // pink
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={sortedData} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#2a3a52" />
        <XAxis type="number" tick={{ fontSize: 12, fill: '#9ca3af' }} />
        <YAxis dataKey="state" type="category" width={60} tick={{ fontSize: 11, fill: '#9ca3af' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1e293b',
            border: '1px solid #0ea5e9',
            borderRadius: '4px',
          }}
          formatter={(value) => `${value}%`}
        />
        <Bar dataKey="probability" fill="#06b6d4" radius={[0, 8, 8, 0]}>
          {sortedData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getColor(entry.probability)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/**
 * State Vector Display Component
 * Shows amplitudes and phases in a readable format
 */
export function StateVectorDisplay({ statevector }) {
  if (!statevector || statevector.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No state vector data
      </div>
    );
  }

<<<<<<< HEAD
=======
  const width = Math.max(Math.ceil(Math.log2(statevector.length || 1)), 1);

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  return (
    <div className="p-4 overflow-auto">
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-quantum-primary mb-4">State Vector</h3>
        <div className="grid grid-cols-1 gap-2 max-w-xl">
          {statevector.map((amplitude, idx) => {

            const isComplex =
              amplitude &&
              typeof amplitude === 'object' &&
              amplitude.real !== undefined &&
              amplitude.imag !== undefined;

            const magnitude = isComplex
              ? Math.sqrt((amplitude.real || 0) ** 2 + (amplitude.imag || 0) ** 2)
              : Math.abs(amplitude);

            const percent = (magnitude * 100).toFixed(2);

            return (
              <div key={idx} className="flex items-center gap-3">
<<<<<<< HEAD
                <div className="w-16 font-mono text-xs text-gray-400">|{idx}⟩:</div>
=======
                <div className="w-24 font-mono text-xs text-gray-400">
                  |{formatBasisState(idx, width)}&gt;
                </div>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

                <div className="flex-1 bg-dark-300 rounded overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-quantum-primary to-cyan-500 h-6 flex items-center px-2 transition-all"
                    style={{ width: `${percent}%` }}
                  >
                    {percent > 5 && (
                      <span className="text-xs font-mono text-dark-300">
                        {percent}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="w-12 text-right font-mono text-xs text-gray-500">
                  {percent}%
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Q-Sphere Component
 * Projects quantum state onto a 2D circle
 */
export function QSphere({ statevector }) {
  if (!statevector || statevector.length < 2) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        Requires at least 2 qubits for Q-Sphere
      </div>
    );
  }

  const size = 300;
  const center = size / 2;
  const radius = size / 2 - 40;
<<<<<<< HEAD
=======
  const width = Math.max(Math.ceil(Math.log2(statevector.length || 1)), 1);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

  // Calculate angles for each state
  const points = statevector.map((amp, idx) => {

    const isComplex =
      amp &&
      typeof amp === 'object' &&
      amp.real !== undefined &&
      amp.imag !== undefined;

    const magnitude = isComplex
      ? Math.sqrt((amp.real || 0) ** 2 + (amp.imag || 0) ** 2)
      : Math.abs(amp);

    const angle = (idx / statevector.length) * Math.PI * 2;

    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);

    return {
      idx,
      x,
      y,
      magnitude,
      angle,
      color: `hsl(${(angle * 180) / Math.PI}, 80%, 50%)`,
    };

  });

  return (
    <div className="flex items-center justify-center h-full p-4">

      <svg width={size} height={size} className="drop-shadow-lg">

        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#444"
          strokeWidth="2"
        />

        {/* Grid lines */}
        <line
          x1={center}
          y1={center - radius}
          x2={center}
          y2={center + radius}
          stroke="#333"
          strokeWidth="1"
        />

        <line
          x1={center - radius}
          y1={center}
          x2={center + radius}
          y2={center}
          stroke="#333"
          strokeWidth="1"
        />

        {/* Radius markers */}
        {[0.25, 0.5, 0.75].map((r) => (
          <circle
            key={`marker-${r}`}
            cx={center}
            cy={center}
            r={radius * r}
            fill="none"
            stroke="#333"
            strokeWidth="1"
            strokeDasharray="4,4"
          />
        ))}

        {/* State points */}
        {points.map((point) => (

          <g key={point.idx}>

            <line
              x1={center}
              y1={center}
              x2={point.x}
              y2={point.y}
              stroke={point.color}
              strokeWidth="1"
              opacity={point.magnitude}
            />

            <circle
              cx={point.x}
              cy={point.y}
              r={4 + point.magnitude * 3}
              fill={point.color}
              opacity={point.magnitude}
            />

            <text
              x={point.x}
              y={point.y - 8}
              fontSize="10"
              fill="#ccc"
              textAnchor="middle"
              opacity={point.magnitude}
            >
<<<<<<< HEAD
              {point.idx}
=======
              {formatBasisState(point.idx, width)}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            </text>

          </g>

        ))}

      </svg>

    </div>
  );
}

/**
 * Probability Matrix Component
 * Shows 2D probability distribution for multi-qubit states
 */
export function ProbabilityMatrix({ probabilities }) {

  if (!probabilities || Object.keys(probabilities).length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No probability data
      </div>
    );
  }

  const entries = Object.entries(probabilities)
    .map(([state, prob]) => ({
      state,
      prob: parseFloat(prob),
    }))
    .sort((a, b) => b.prob - a.prob)
    .slice(0, 16);

  const maxProb = Math.max(...entries.map((e) => e.prob));

  return (
    <div className="p-4 overflow-auto">

      <div className="grid grid-cols-2 gap-2 max-w-2xl">

        {entries.map((entry) => (

          <div
            key={entry.state}
            className="p-3 rounded bg-dark-300 border border-dark-400 hover:border-quantum-primary transition"
          >

            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-quantum-primary">
                {entry.state}
              </span>

              <span className="text-xs text-gray-400">
                {(entry.prob * 100).toFixed(1)}%
              </span>
            </div>

            <div className="w-full h-2 bg-dark-400 rounded overflow-hidden">

              <div
                className="h-full bg-gradient-to-r from-quantum-primary to-cyan-500"
                style={{ width: `${(entry.prob / maxProb) * 100}%` }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
