export const GATES = {
  single: [
    { name: "h", label: "H", tooltip: "Hadamard Gate" },
    { name: "x", label: "X", tooltip: "Pauli-X Gate" },
    { name: "y", label: "Y", tooltip: "Pauli-Y Gate" },
    { name: "z", label: "Z", tooltip: "Pauli-Z Gate" },
    { name: "s", label: "S", tooltip: "Phase Gate" },
    { name: "t", label: "T", tooltip: "T Gate" }
  ],

  rotation: [
    { name: "rx", label: "RX", parameterized: true, tooltip: "Rotation X" },
    { name: "ry", label: "RY", parameterized: true, tooltip: "Rotation Y" },
    { name: "rz", label: "RZ", parameterized: true, tooltip: "Rotation Z" }
  ],

  multi: [
    { name: "cx", label: "CX", controlled: true, tooltip: "Controlled X" },
    { name: "cz", label: "CZ", controlled: true, tooltip: "Controlled Z" },
    { name: "swap", label: "SW", tooltip: "Swap Gate" }
  ],

  measurement: [
    { name: "measure", label: "M", tooltip: "Measurement Gate" }
  ]
};

export function isParameterizedGate(gate) {
  return ["rx", "ry", "rz"].includes(gate);
}

export function isControlledGate(gate) {
  return ["cx", "cz"].includes(gate);
}
