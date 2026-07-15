"""Reusable circuit export helpers."""

from typing import Dict, List


def normalize_controls(gate: Dict) -> List[int]:
    controls = gate.get("controls")
    if controls:
        return [int(control) for control in controls if control is not None]

    control = gate.get("control")
    return [int(control)] if control is not None else []


def gate_timestep(gate: Dict, fallback: int = 0) -> int:
    time_step = gate.get("timeStep")
    return int(time_step) if time_step is not None else fallback


def sort_gates(gates: List[Dict]) -> List[Dict]:
    return [
        item[1]
        for item in sorted(
            enumerate(gates),
            key=lambda item: (gate_timestep(item[1], item[0]), item[1].get("target", 0)),
        )
    ]


def generate_qiskit_code(num_qubits: int, gates: List[Dict]) -> str:
    lines = [
        "import numpy as np",
        "from qiskit import QuantumCircuit",
        "from qiskit_aer import AerSimulator",
        "",
        f"qc = QuantumCircuit({num_qubits}, {num_qubits})",
    ]

    for gate in sort_gates(gates):
        lines.extend(qiskit_gate_lines(gate))

    lines.extend(
        [
            "qc.measure(range(qc.num_qubits), range(qc.num_clbits))",
            "",
            "simulator = AerSimulator()",
            "result = simulator.run(qc, shots=1024).result()",
            "print(result.get_counts(qc))",
        ]
    )
    return "\n".join(lines)


def qiskit_gate_lines(gate: Dict) -> List[str]:
    gate_type = str(gate.get("gate", "")).lower()
    target = gate.get("target")
    controls = normalize_controls(gate)
    parameter = gate.get("parameter")

    if gate_type in {"h", "x", "y", "z", "s", "t"}:
        return [f"qc.{gate_type}({target})"]
    if gate_type in {"rx", "ry", "rz"}:
        return [f"qc.{gate_type}({parameter if parameter is not None else 'np.pi / 4'}, {target})"]
    if gate_type in {"cx", "cz"} and len(controls) == 1:
        return [f"qc.{gate_type}({controls[0]}, {target})"]
    if gate_type == "swap" and len(controls) == 1:
        return [f"qc.swap({controls[0]}, {target})"]
    if gate_type in {"ccx", "toffoli"} and len(controls) == 2:
        return [f"qc.ccx({controls[0]}, {controls[1]}, {target})"]
    if gate_type == "measure":
        return [f"qc.measure({target}, {target})"]
    return [f"# Unsupported or incomplete gate: {gate_type}"]


def generate_openqasm(num_qubits: int, gates: List[Dict]) -> str:
    lines = [
        "OPENQASM 2.0;",
        'include "qelib1.inc";',
        f"qreg q[{num_qubits}];",
        f"creg c[{num_qubits}];",
        "",
    ]

    for gate in sort_gates(gates):
        lines.extend(qasm_gate_lines(gate))

    lines.append("measure q -> c;")
    return "\n".join(lines)


def qasm_gate_lines(gate: Dict) -> List[str]:
    gate_type = str(gate.get("gate", "")).lower()
    target = gate.get("target")
    controls = normalize_controls(gate)
    parameter = gate.get("parameter")

    if gate_type in {"h", "x", "y", "z", "s", "t"}:
        return [f"{gate_type} q[{target}];"]
    if gate_type in {"rx", "ry", "rz"}:
        return [f"{gate_type}({parameter if parameter is not None else 'pi/4'}) q[{target}];"]
    if gate_type in {"cx", "cz"} and len(controls) == 1:
        return [f"{gate_type} q[{controls[0]}], q[{target}];"]
    if gate_type == "swap" and len(controls) == 1:
        return [f"swap q[{controls[0]}], q[{target}];"]
    if gate_type in {"ccx", "toffoli"} and len(controls) == 2:
        return [f"ccx q[{controls[0]}], q[{controls[1]}], q[{target}];"]
    if gate_type == "measure":
        return [f"measure q[{target}] -> c[{target}];"]
    return [f"// Unsupported or incomplete gate: {gate_type}"]
