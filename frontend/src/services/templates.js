const gate = (id, gateName, target, timeStep, options = {}) => ({
  id,
  gate: gateName,
  target,
  timeStep,
  control: options.controls?.[0] ?? options.control ?? null,
  controls: options.controls || (options.control !== undefined ? [options.control] : []),
  parameter: options.parameter ?? null,
});

const formatParameter = (value) => {
  if (value === null || value === undefined) {
    return '';
  }

  const knownAngles = new Map([
    [Math.PI / 8, 'pi/8'],
    [Math.PI / 4, 'pi/4'],
    [Math.PI / 2, 'pi/2'],
    [Math.PI, 'pi'],
    [-Math.PI / 8, '-pi/8'],
    [-Math.PI / 4, '-pi/4'],
    [-Math.PI / 2, '-pi/2'],
    [-Math.PI, '-pi'],
  ]);

  for (const [angle, label] of knownAngles.entries()) {
    if (Math.abs(value - angle) < 1e-8) {
      return label;
    }
  }

  return Number(value).toFixed(2);
};

const describeGate = (gateData) => {
  const controls = gateData.controls?.length
    ? gateData.controls
    : gateData.control !== null && gateData.control !== undefined
      ? [gateData.control]
      : [];
  const gateLabel = String(gateData.gate || '').toUpperCase();
  const parameterLabel = formatParameter(gateData.parameter);
  const targetLabel = `q${gateData.target}`;

  if (controls.length > 0) {
    const controlLabel = controls.map((control) => `q${control}`).join(', ');
    const suffix = parameterLabel ? `(${parameterLabel})` : '';
    return `${gateLabel}${suffix} ${controlLabel} -> ${targetLabel}`;
  }

  if (parameterLabel) {
    return `${gateLabel}(${parameterLabel}) ${targetLabel}`;
  }

  return `${gateLabel} ${targetLabel}`;
};

export const ALGORITHM_TEMPLATES = [
  {
    id: 'bell-state',
    name: 'Bell State',
    description: 'Creates the canonical two-qubit entangled Bell pair.',
    purpose: 'Introduce entanglement and correlated measurement outcomes in the smallest possible circuit.',
    difficulty: 'Beginner',
    explanation:
      'Bell-state preparation is the standard first entanglement exercise in quantum computing. A Hadamard creates superposition on the first qubit and a CNOT spreads that superposition into a maximally entangled two-qubit state.',
    qubits: 2,
    gates: [
      gate(101, 'h', 0, 0),
      gate(102, 'cx', 1, 1, { control: 0 }),
    ],
  },
  {
    id: 'ghz',
    name: 'GHZ State',
    description: 'Extends Bell-state entanglement across three qubits.',
    purpose: 'Show multipartite entanglement and how one control qubit can correlate an entire register.',
    difficulty: 'Beginner',
    explanation:
      'A GHZ circuit generalizes Bell-state preparation to three qubits. The first qubit is placed into superposition and then fans out through CNOT operations so all qubits collapse together into either 000 or 111.',
    qubits: 3,
    gates: [
      gate(201, 'h', 0, 0),
      gate(202, 'cx', 1, 1, { control: 0 }),
      gate(203, 'cx', 2, 2, { control: 0 }),
    ],
  },
  {
    id: 'deutsch-jozsa',
    name: 'Deutsch-Jozsa Algorithm',
    description: 'Distinguishes balanced and constant oracles in one query.',
    purpose: 'Demonstrate a quantum speedup by testing a function globally instead of input by input.',
    difficulty: 'Intermediate',
    explanation:
      'Deutsch-Jozsa prepares an ancilla in the |- > state, applies Hadamards, and evaluates an oracle in superposition. The final Hadamards on the input register reveal whether the oracle is constant or balanced from a single evaluation.',
    qubits: 3,
    gates: [
      gate(401, 'x', 2, 0),
      gate(402, 'h', 0, 1),
      gate(403, 'h', 1, 1),
      gate(404, 'h', 2, 1),
      gate(405, 'cx', 2, 2, { control: 0 }),
      gate(406, 'cx', 2, 3, { control: 1 }),
      gate(407, 'h', 0, 4),
      gate(408, 'h', 1, 4),
    ],
  },
  {
    id: 'teleportation',
    name: 'Quantum Teleportation',
    description: 'Transfers an unknown state using entanglement and conditional correction.',
    purpose: 'Show how quantum information can be relocated without physically copying the original qubit.',
    difficulty: 'Intermediate',
    explanation:
      'Teleportation first entangles a Bell pair, then mixes the source qubit into that pair. The final controlled correction stage reconstructs the source state on a distant qubit while respecting the no-cloning principle.',
    qubits: 3,
    gates: [
      gate(601, 'h', 1, 0),
      gate(602, 'cx', 2, 1, { control: 1 }),
      gate(603, 'cx', 1, 2, { control: 0 }),
      gate(604, 'h', 0, 3),
      gate(605, 'cx', 2, 4, { control: 1 }),
      gate(606, 'cz', 2, 5, { control: 0 }),
    ],
  },
  {
    id: 'grover-2q',
    name: "Grover's Algorithm",
    description: 'Amplifies the marked state in a two-qubit search space.',
    purpose: 'Illustrate amplitude amplification and how an oracle plus diffuser biases the correct answer.',
    difficulty: 'Intermediate',
    explanation:
      "Grover's algorithm alternates an oracle that flips the marked state's phase with a diffusion operator that reflects amplitudes about the mean. Even a two-qubit version makes the target basis state measurably more likely.",
    qubits: 2,
    gates: [
      gate(701, 'h', 0, 0),
      gate(702, 'h', 1, 0),
      gate(703, 'cz', 1, 1, { control: 0 }),
      gate(704, 'h', 0, 2),
      gate(705, 'h', 1, 2),
      gate(706, 'x', 0, 3),
      gate(707, 'x', 1, 3),
      gate(708, 'h', 1, 4),
      gate(709, 'cx', 1, 5, { control: 0 }),
      gate(710, 'h', 1, 6),
      gate(711, 'x', 0, 7),
      gate(712, 'x', 1, 7),
      gate(713, 'h', 0, 8),
      gate(714, 'h', 1, 8),
    ],
  },
  {
    id: 'qft-3q',
    name: 'Quantum Fourier Transform (QFT)',
    description: 'Implements a three-qubit Fourier transform with supported gates.',
    purpose: 'Demonstrate the phase-encoding pattern used in period finding and phase estimation.',
    difficulty: 'Advanced',
    explanation:
      'QFT reorganizes amplitudes into a phase-sensitive frequency basis. This template uses Hadamards, controlled phase decompositions built from RZ and CNOT, and a final swap so the qubit order matches the standard QFT output layout.',
    qubits: 3,
    gates: [
      gate(801, 'h', 2, 0),
      gate(802, 'rz', 2, 1, { parameter: Math.PI / 4 }),
      gate(803, 'cx', 2, 2, { control: 1 }),
      gate(804, 'rz', 2, 3, { parameter: -Math.PI / 4 }),
      gate(805, 'cx', 2, 4, { control: 1 }),
      gate(806, 'rz', 1, 5, { parameter: Math.PI / 4 }),
      gate(807, 'rz', 2, 6, { parameter: Math.PI / 8 }),
      gate(808, 'cx', 2, 7, { control: 0 }),
      gate(809, 'rz', 2, 8, { parameter: -Math.PI / 8 }),
      gate(810, 'cx', 2, 9, { control: 0 }),
      gate(811, 'rz', 0, 10, { parameter: Math.PI / 8 }),
      gate(812, 'h', 1, 11),
      gate(813, 'rz', 1, 12, { parameter: Math.PI / 4 }),
      gate(814, 'cx', 1, 13, { control: 0 }),
      gate(815, 'rz', 1, 14, { parameter: -Math.PI / 4 }),
      gate(816, 'cx', 1, 15, { control: 0 }),
      gate(817, 'rz', 0, 16, { parameter: Math.PI / 4 }),
      gate(818, 'h', 0, 17),
      gate(819, 'swap', 2, 18, { control: 0 }),
    ],
  },
];

export const cloneTemplate = (template) => ({
  id: null,
  name: template.name,
  circuit: {
    qubits: template.qubits,
    gates: template.gates.map((item, index) => ({
      ...item,
      id: Date.now() + index,
    })),
  },
});

export const describeCircuitTemplate = (template) => {
  const steps = template.gates.reduce((accumulator, gateData) => {
    const step = gateData.timeStep ?? 0;
    accumulator.set(step, [...(accumulator.get(step) || []), describeGate(gateData)]);
    return accumulator;
  }, new Map());

  return [...steps.entries()]
    .sort(([left], [right]) => left - right)
    .map(([timeStep, operations]) => `t${timeStep}: ${operations.join(' | ')}`)
    .join('\n');
};
