<<<<<<< HEAD
=======
import { generateQiskitCode } from './codeGenerator';
import { normalizeControls, sortGates } from './circuitUtils';

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
/**
 * Circuit Export Utilities
 * Supports: OpenQASM, JSON, and circuit visualization export
 */

/**
 * Generate OpenQASM code from circuit
 */
export function generateOpenQASM(numQubits, gates) {
  let qasm = 'OPENQASM 2.0;\n';
  qasm += 'include "qelib1.inc";\n';
  qasm += `qreg q[${numQubits}];\n`;
  qasm += `creg c[${numQubits}];\n\n`;

<<<<<<< HEAD
  // Sort gates by time step then by target
  const sortedGates = [...gates].sort((a, b) => {
    if (a.timeStep !== b.timeStep) return a.timeStep - b.timeStep;
    return a.target - b.target;
  });

  let lastTimeStep = -1;
  sortedGates.forEach((gate) => {
    if (gate.timeStep !== lastTimeStep && lastTimeStep !== -1) {
      // qasm += '\n'; // Add spacing between time steps
      lastTimeStep = gate.timeStep;
    }

=======
  const sortedGates = sortGates(gates);

  sortedGates.forEach((gate) => {
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    switch (gate.gate.toLowerCase()) {
      case 'h':
        qasm += `h q[${gate.target}];\n`;
        break;
      case 'x':
        qasm += `x q[${gate.target}];\n`;
        break;
      case 'y':
        qasm += `y q[${gate.target}];\n`;
        break;
      case 'z':
        qasm += `z q[${gate.target}];\n`;
        break;
      case 's':
        qasm += `s q[${gate.target}];\n`;
        break;
      case 't':
        qasm += `t q[${gate.target}];\n`;
        break;
      case 'rx':
        qasm += `rx(${gate.parameter || 1.57}) q[${gate.target}];\n`;
        break;
      case 'ry':
        qasm += `ry(${gate.parameter || 1.57}) q[${gate.target}];\n`;
        break;
      case 'rz':
        qasm += `rz(${gate.parameter || 1.57}) q[${gate.target}];\n`;
        break;
      case 'cx':
<<<<<<< HEAD
        if (gate.control !== undefined && gate.control !== null) {
          qasm += `cx q[${gate.control}], q[${gate.target}];\n`;
        }
        break;
      case 'cz':
        if (gate.control !== undefined && gate.control !== null) {
          qasm += `cz q[${gate.control}], q[${gate.target}];\n`;
        }
        break;
      case 'swap':
        qasm += `swap q[${gate.target}], q[${gate.control}];\n`;
=======
        if (normalizeControls(gate).length === 1) {
          qasm += `cx q[${normalizeControls(gate)[0]}], q[${gate.target}];\n`;
        }
        break;
      case 'cz':
        if (normalizeControls(gate).length === 1) {
          qasm += `cz q[${normalizeControls(gate)[0]}], q[${gate.target}];\n`;
        }
        break;
      case 'swap':
        if (normalizeControls(gate).length === 1) {
          qasm += `swap q[${normalizeControls(gate)[0]}], q[${gate.target}];\n`;
        }
        break;
      case 'ccx':
      case 'toffoli':
        if (normalizeControls(gate).length === 2) {
          qasm += `ccx q[${normalizeControls(gate)[0]}], q[${normalizeControls(gate)[1]}], q[${gate.target}];\n`;
        }
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        break;
      case 'measure':
        qasm += `measure q[${gate.target}] -> c[${gate.target}];\n`;
        break;
      default:
        qasm += `// Unknown gate: ${gate.gate}\n`;
    }
  });

  return qasm;
}

<<<<<<< HEAD
=======
export function generateQiskit(numQubits, gates) {
  return generateQiskitCode(numQubits, numQubits, gates);
}

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
/**
 * Export circuit as JSON
 */
export function exportCircuitJSON(circuitName, numQubits, gates) {
  const circuitData = {
    name: circuitName || 'Quantum Circuit',
    version: '1.0',
    metadata: {
      created: new Date().toISOString(),
      qubits: numQubits,
      gates: gates.length,
    },
    circuit: {
      qubits: numQubits,
      classicalBits: numQubits,
<<<<<<< HEAD
      gates: gates.map((gate) => ({
        id: gate.id,
        name: gate.gate.toUpperCase(),
        target: gate.target,
        control: gate.control,
        timeStep: gate.timeStep,
        parameter: gate.parameter,
      })),
=======
        gates: gates.map((gate) => ({
          id: gate.id,
          name: gate.gate.toUpperCase(),
          target: gate.target,
          control: gate.control,
          controls: normalizeControls(gate),
          timeStep: gate.timeStep,
          parameter: gate.parameter,
        })),
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    },
  };

  return JSON.stringify(circuitData, null, 2);
}

/**
 * Download file utility
 */
export function downloadFile(content, filename, mimeType = 'text/plain') {
<<<<<<< HEAD
  const blob = new Blob([content], { type: mimeType });
=======
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
}

<<<<<<< HEAD
/**
 * Export circuit visualization as PNG (canvas-based)
 */
export function exportCircuitAsPNG(canvasElement, filename) {
  if (!canvasElement) return;

  canvasElement.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    downloadFile(url, filename || 'circuit.png', 'image/png');
  });
=======
export function downloadSvgAsPng(svgContent, filename = 'circuit.png') {
  const image = new Image();
  const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  image.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = image.width || 800;
    canvas.height = image.height || 600;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0);
    URL.revokeObjectURL(url);

    canvas.toBlob((blob) => {
      const pngUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(pngUrl);
    }, 'image/png');
  };

  image.src = url;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
}

/**
 * Generate circuit visualization SVG
 */
export function generateCircuitSVG(numQubits, gates, width = 800, height = 600) {
  const padding = 40;
  const qubitSpacing = (height - 2 * padding) / Math.max(numQubits - 1, 1);
<<<<<<< HEAD
  const timeSteps = gates.length > 0 ? Math.max(...gates.map((g) => g.timeStep)) + 1 : 1;
=======
  const sortedGates = sortGates(gates);
  const timeSteps = sortedGates.length > 0 ? Math.max(...sortedGates.map((g) => g.timeStep ?? 0)) + 1 : 1;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  const gateWidth = (width - 2 * padding) / timeSteps;

  let svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<defs><style>
    .qubit-label { font-family: monospace; font-size: 12px; fill: #00d4ff; font-weight: bold; }
    .gate-box { fill: #06b6d4; stroke: #00d4ff; stroke-width: 2; }
    .qubit-line { stroke: #666; stroke-width: 1; }
    .time-label { font-family: monospace; font-size: 10px; fill: #888; }
  </style></defs>`;

  // Draw qubit lines and labels
  for (let q = 0; q < numQubits; q++) {
    const y = padding + q * qubitSpacing;

    // Label
    svg += `<text x="10" y="${y + 5}" class="qubit-label">q[${q}]</text>`;

    // Wire
    svg += `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" class="qubit-line" />`;
  }

  // Draw gates
<<<<<<< HEAD
  gates.forEach((gate) => {
    const y = padding + gate.target * qubitSpacing;
    const x = padding + gate.timeStep * gateWidth + gateWidth / 2 - 15;

    // Gate box
    svg += `<rect x="${x}" y="${y - 12}" width="30" height="24" class="gate-box" />`;

    // Gate label
    const gateLabel = gate.gate.toUpperCase().substring(0, 2);
    svg += `<text x="${x + 15}" y="${y + 4}" style="font-family:monospace;font-size:10px;fill:black;font-weight:bold;text-anchor:middle;">${gateLabel}</text>`;
=======
  sortedGates.forEach((gate) => {
    const y = padding + gate.target * qubitSpacing;
    const x = padding + gate.timeStep * gateWidth + gateWidth / 2 - 15;
    const controls = normalizeControls(gate);

    controls.forEach((control) => {
      const cy = padding + control * qubitSpacing;
      svg += `<line x1="${x + 15}" y1="${cy}" x2="${x + 15}" y2="${y}" stroke="#00d4ff" stroke-width="2" />`;
      if (gate.gate === 'swap') {
        svg += `<text x="${x + 15}" y="${cy + 4}" style="font-family:monospace;font-size:16px;fill:#00d4ff;font-weight:bold;text-anchor:middle;">×</text>`;
      } else {
        svg += `<circle cx="${x + 15}" cy="${cy}" r="5" fill="#00d4ff" />`;
      }
    });

    if (gate.gate === 'cx' || gate.gate === 'ccx') {
      svg += `<circle cx="${x + 15}" cy="${y}" r="11" fill="none" stroke="#00d4ff" stroke-width="2" />`;
      svg += `<line x1="${x + 15}" y1="${y - 8}" x2="${x + 15}" y2="${y + 8}" stroke="#00d4ff" stroke-width="2" />`;
      svg += `<line x1="${x + 7}" y1="${y}" x2="${x + 23}" y2="${y}" stroke="#00d4ff" stroke-width="2" />`;
    } else if (gate.gate === 'swap') {
      svg += `<text x="${x + 15}" y="${y + 4}" style="font-family:monospace;font-size:16px;fill:#00d4ff;font-weight:bold;text-anchor:middle;">×</text>`;
    } else {
      svg += `<rect x="${x}" y="${y - 12}" width="30" height="24" class="gate-box" />`;
      const gateLabel = gate.gate.toUpperCase().substring(0, 2);
      svg += `<text x="${x + 15}" y="${y + 4}" style="font-family:monospace;font-size:10px;fill:black;font-weight:bold;text-anchor:middle;">${gateLabel}</text>`;
    }
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  });

  svg += '</svg>';
  return svg;
}
