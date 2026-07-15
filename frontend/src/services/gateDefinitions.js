/**
 * Gate definitions for the quantum circuit builder
 */
export const GATES = {
  single: [
    { name: 'h', label: 'H', tooltip: 'Hadamard', color: 'bg-blue-600' },
    { name: 'x', label: 'X', tooltip: 'Pauli-X', color: 'bg-red-600' },
    { name: 'y', label: 'Y', tooltip: 'Pauli-Y', color: 'bg-yellow-600' },
    { name: 'z', label: 'Z', tooltip: 'Pauli-Z', color: 'bg-purple-600' },
    { name: 's', label: 'S', tooltip: 'Phase Gate', color: 'bg-green-600' },
    { name: 't', label: 'T', tooltip: 'T Gate', color: 'bg-indigo-600' },
  ],
  rotation: [
    { name: 'rx', label: 'RX', tooltip: 'Rotate around X', color: 'bg-orange-600', parameterized: true },
    { name: 'ry', label: 'RY', tooltip: 'Rotate around Y', color: 'bg-orange-600', parameterized: true },
    { name: 'rz', label: 'RZ', tooltip: 'Rotate around Z', color: 'bg-orange-600', parameterized: true },
  ],
  multi: [
<<<<<<< HEAD
    { name: 'cx', label: 'CX', tooltip: 'CNOT Gate', color: 'bg-cyan-600', controlled: true },
    { name: 'cz', label: 'CZ', tooltip: 'CZ Gate', color: 'bg-cyan-600', controlled: true },
    { name: 'swap', label: 'SWAP', tooltip: 'SWAP Gate', color: 'bg-pink-600', controlled: true },
=======
    { name: 'cx', label: 'CX', tooltip: 'CNOT Gate', color: 'bg-cyan-600', controlled: true, controlsRequired: 1 },
    { name: 'cz', label: 'CZ', tooltip: 'CZ Gate', color: 'bg-cyan-600', controlled: true, controlsRequired: 1 },
    { name: 'swap', label: 'SWAP', tooltip: 'SWAP Gate', color: 'bg-pink-600', controlled: true, controlsRequired: 1 },
    { name: 'ccx', label: 'CCX', tooltip: 'Toffoli Gate', color: 'bg-teal-600', controlled: true, controlsRequired: 2 },
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  ],
  measurement: [
    { name: 'measure', label: 'M', tooltip: 'Measurement', color: 'bg-gray-600' },
  ],
};

/**
 * Get all available gates
 */
export const getAllGates = () => {
  return [
    ...GATES.single,
    ...GATES.rotation,
    ...GATES.multi,
    ...GATES.measurement,
  ];
};

/**
 * Get gate by name
 */
export const getGateByName = (name) => {
  return getAllGates().find(g => g.name === name);
};

/**
 * Check if gate is parameterized
 */
export const isParameterizedGate = (name) => {
  const gate = getGateByName(name);
  return gate?.parameterized || false;
};

/**
 * Check if gate is controlled
 */
export const isControlledGate = (name) => {
  const gate = getGateByName(name);
  return gate?.controlled || false;
};
<<<<<<< HEAD
=======

export const getControlsRequired = (name) => {
  const gate = getGateByName(name);
  return gate?.controlsRequired || 0;
};
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
