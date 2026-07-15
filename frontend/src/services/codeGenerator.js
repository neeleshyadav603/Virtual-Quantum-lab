/**
 * Generate Qiskit Python code from circuit representation
 */
export const generateQiskitCode = (numQubits, numClassicalBits, gates) => {
  let code = `from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister
from qiskit_aer import AerSimulator
from qiskit.visualization import plot_histogram

# Create quantum and classical registers
qr = QuantumRegister(${numQubits}, 'q')
cr = ClassicalRegister(${numClassicalBits}, 'c')

# Create quantum circuit
qc = QuantumCircuit(qr, cr)

# Add gates
`;

  gates.forEach((gate) => {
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
  const { gate: gateType, target, control, parameter } = gate;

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
      return `qc.cx(${control}, ${target})\n`;
    case 'cz':
      return `qc.cz(${control}, ${target})\n`;
    case 'swap':
      return `qc.swap(${control}, ${target})\n`;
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

  gates.forEach((gate) => {
    code += generateOpenQASMGateCode(gate);
  });

  code += `
// Measure
measure q -> c;
`;

  return code;
};

const generateOpenQASMGateCode = (gate) => {
  const { gate: gateType, target, control, parameter } = gate;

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
      return `cx q[${control}], q[${target}];\n`;
    case 'cz':
      return `cz q[${control}], q[${target}];\n`;
    case 'swap':
      return `swap q[${control}], q[${target}];\n`;
    case 'measure':
      return '';
    default:
      return '';
  }
};
