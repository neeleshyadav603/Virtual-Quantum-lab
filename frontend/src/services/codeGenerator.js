<<<<<<< HEAD
=======
import { normalizeControls, sortGates } from './circuitUtils';

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
/**
 * Generate Qiskit Python code from circuit representation
 */
export const generateQiskitCode = (numQubits, numClassicalBits, gates) => {
  let code = `from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister
from qiskit_aer import AerSimulator
from qiskit.visualization import plot_histogram
<<<<<<< HEAD
=======
import numpy as np
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

# Create quantum and classical registers
qr = QuantumRegister(${numQubits}, 'q')
cr = ClassicalRegister(${numClassicalBits}, 'c')

# Create quantum circuit
qc = QuantumCircuit(qr, cr)

# Add gates
`;

<<<<<<< HEAD
  gates.forEach((gate) => {
=======
  sortGates(gates).forEach((gate) => {
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    code += generateQiskitGateCode(gate, numQubits);
  });

  code += `
# Measure
qc.measure(qr, cr)

# Visualize
print(qc)

# Simulate
simulator = AerSimulator()
job = simulator.run(qc, shots=1024)
result = job.result()
counts = result.get_counts(qc)

print(counts)
`;

  return code;
};

const generateQiskitGateCode = (gate, numQubits) => {
<<<<<<< HEAD
  const { gate: gateType, target, control, parameter } = gate;
=======
  const { gate: gateType, target, parameter } = gate;
  const controls = normalizeControls(gate);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

  switch (gateType) {
    case 'h':
      return `qc.h(${target})\n`;
    case 'x':
      return `qc.x(${target})\n`;
    case 'y':
      return `qc.y(${target})\n`;
    case 'z':
      return `qc.z(${target})\n`;
    case 's':
      return `qc.s(${target})\n`;
    case 't':
      return `qc.t(${target})\n`;
    case 'rx':
      return `qc.rx(${parameter || 'np.pi/4'}, ${target})\n`;
    case 'ry':
      return `qc.ry(${parameter || 'np.pi/4'}, ${target})\n`;
    case 'rz':
      return `qc.rz(${parameter || 'np.pi/4'}, ${target})\n`;
    case 'cx':
<<<<<<< HEAD
      return `qc.cx(${control}, ${target})\n`;
    case 'cz':
      return `qc.cz(${control}, ${target})\n`;
    case 'swap':
      return `qc.swap(${control}, ${target})\n`;
=======
      return controls.length === 1 ? `qc.cx(${controls[0]}, ${target})\n` : `# CX requires 1 control\n`;
    case 'cz':
      return controls.length === 1 ? `qc.cz(${controls[0]}, ${target})\n` : `# CZ requires 1 control\n`;
    case 'swap':
      return controls.length === 1 ? `qc.swap(${controls[0]}, ${target})\n` : `# SWAP requires 1 partner qubit\n`;
    case 'ccx':
    case 'toffoli':
      return controls.length === 2 ? `qc.ccx(${controls[0]}, ${controls[1]}, ${target})\n` : `# CCX requires 2 controls\n`;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    case 'measure':
      return `qc.measure(${target}, ${target})\n`;
    default:
      return '';
  }
};

/**
 * Generate OpenQASM code from circuit representation
 */
export const generateOpenQASMCode = (numQubits, numClassicalBits, gates) => {
  let code = `OPENQASM 2.0;
include "qelib1.inc";

qreg q[${numQubits}];
creg c[${numClassicalBits}];

// Add gates
`;

<<<<<<< HEAD
  gates.forEach((gate) => {
=======
  sortGates(gates).forEach((gate) => {
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    code += generateOpenQASMGateCode(gate);
  });

  code += `
// Measure
measure q -> c;
`;

  return code;
};

const generateOpenQASMGateCode = (gate) => {
<<<<<<< HEAD
  const { gate: gateType, target, control, parameter } = gate;
=======
  const { gate: gateType, target, parameter } = gate;
  const controls = normalizeControls(gate);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

  switch (gateType) {
    case 'h':
      return `h q[${target}];\n`;
    case 'x':
      return `x q[${target}];\n`;
    case 'y':
      return `y q[${target}];\n`;
    case 'z':
      return `z q[${target}];\n`;
    case 's':
      return `s q[${target}];\n`;
    case 't':
      return `t q[${target}];\n`;
    case 'rx':
      return `rx(${parameter || 'pi/4'}) q[${target}];\n`;
    case 'ry':
      return `ry(${parameter || 'pi/4'}) q[${target}];\n`;
    case 'rz':
      return `rz(${parameter || 'pi/4'}) q[${target}];\n`;
    case 'cx':
<<<<<<< HEAD
      return `cx q[${control}], q[${target}];\n`;
    case 'cz':
      return `cz q[${control}], q[${target}];\n`;
    case 'swap':
      return `swap q[${control}], q[${target}];\n`;
=======
      return controls.length === 1 ? `cx q[${controls[0]}], q[${target}];\n` : `// CX requires 1 control\n`;
    case 'cz':
      return controls.length === 1 ? `cz q[${controls[0]}], q[${target}];\n` : `// CZ requires 1 control\n`;
    case 'swap':
      return controls.length === 1 ? `swap q[${controls[0]}], q[${target}];\n` : `// SWAP requires 1 partner qubit\n`;
    case 'ccx':
    case 'toffoli':
      return controls.length === 2 ? `ccx q[${controls[0]}], q[${controls[1]}], q[${target}];\n` : `// CCX requires 2 controls\n`;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
    case 'measure':
      return '';
    default:
      return '';
  }
};
