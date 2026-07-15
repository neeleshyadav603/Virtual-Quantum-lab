from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister, transpile
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, depolarizing_error, thermal_relaxation_error, amplitude_damping_error, phase_damping_error, pauli_error
import numpy as np
from typing import List, Dict, Optional
import time


class QuantumSimulator:
    """Quantum simulator using Qiskit"""

    VALID_GATES = {
        "h","x","y","z","s","t",
        "rx","ry","rz",
        "cx","cz","swap"
    }

    def __init__(self, shots: int = 1024, use_noise: bool = False, noise_model_type: Optional[str] = None):
        self.shots = shots
        self.use_noise = use_noise
        self.noise_model_type = noise_model_type or "depolarizing"
        self.simulator = AerSimulator()
        self.statevector_sim = AerSimulator(method="statevector")

    def build_circuit(self, num_qubits: int, gates: List[Dict]) -> QuantumCircuit:
        """Build quantum circuit"""

        qr = QuantumRegister(num_qubits, 'q')
        cr = ClassicalRegister(num_qubits, 'c')

        qc = QuantumCircuit(qr, cr)

        for gate_data in gates:
            self._add_gate(qc, gate_data)

        qc.measure(qr, cr)

        return qc

    def _add_gate(self, qc: QuantumCircuit, gate_data: Dict):
        """Add gate to circuit"""

        gate_type = gate_data.get("gate")
        target = gate_data.get("target")
        control = gate_data.get("control")
        parameter = gate_data.get("parameter")

        if gate_type not in self.VALID_GATES:
            raise ValueError(f"Unsupported gate: {gate_type}")

        if target is not None and target >= qc.num_qubits:
            raise ValueError("Target qubit out of range")

        if control is not None and control >= qc.num_qubits:
            raise ValueError("Control qubit out of range")

        try:

            if gate_type == "h":
                qc.h(target)

            elif gate_type == "x":
                qc.x(target)

            elif gate_type == "y":
                qc.y(target)

            elif gate_type == "z":
                qc.z(target)

            elif gate_type == "s":
                qc.s(target)

            elif gate_type == "t":
                qc.t(target)

            elif gate_type == "rx":
                qc.rx(parameter if parameter is not None else np.pi/4, target)

            elif gate_type == "ry":
                qc.ry(parameter if parameter is not None else np.pi/4, target)

            elif gate_type == "rz":
                qc.rz(parameter if parameter is not None else np.pi/4, target)

            elif gate_type == "cx":
                qc.cx(control, target)

            elif gate_type == "cz":
                qc.cz(control, target)

            elif gate_type == "swap":
                qc.swap(control, target)

        except Exception as e:
            print("Gate error:", e)

    def simulate(self, num_qubits: int, gates: List[Dict]) -> Dict:
        """Run quantum simulation"""

        start_time = time.time()

        qc = self.build_circuit(num_qubits, gates)

        noise_model = None

        if self.use_noise:
            noise_model = self._create_noise_model()

        compiled = transpile(qc, self.simulator)

        job = self.simulator.run(
            compiled,
            shots=self.shots,
            noise_model=noise_model
        )

        result = job.result()

        counts = result.get_counts(compiled)

        probabilities = {
            state: count / self.shots
            for state, count in counts.items()
        }

        statevector = None
        bloch = None

        try:

            qc_sv = QuantumCircuit(num_qubits)

            for gate_data in gates:
                self._add_gate(qc_sv, gate_data)

            qc_sv.save_statevector()

            compiled_sv = transpile(qc_sv, self.statevector_sim)

            job_sv = self.statevector_sim.run(compiled_sv)

            result_sv = job_sv.result()

            sv = result_sv.get_statevector(compiled_sv)

            print("STATEVECTOR:", sv)

            statevector = [
                [float(amp.real), float(amp.imag)]
                for amp in sv
            ]

            if num_qubits == 1 and len(sv) >= 2:

                alpha = sv[0]
                beta = sv[1]

                x = 2 * np.real(np.conj(alpha) * beta)
                y = 2 * np.imag(np.conj(beta) * alpha)
                z = np.abs(alpha)**2 - np.abs(beta)**2

                bloch = {
                    "x": float(x),
                    "y": float(y),
                    "z": float(z)
                }

        except Exception as e:
            print("Statevector error:", e)

        execution_time = time.time() - start_time

        return {
            "probabilities": probabilities,
            "counts": counts,
            "statevector": statevector,
            "bloch": bloch,
            "execution_time": execution_time
        }

    def _create_noise_model(self):
        """Create noise model based on specified type"""

        if self.noise_model_type == "depolarizing":
            return self._create_depolarizing_noise()
        elif self.noise_model_type == "thermal":
            return self._create_thermal_noise()
        elif self.noise_model_type == "amplitude_damping":
            return self._create_amplitude_damping_noise()
        elif self.noise_model_type == "phase_damping":
            return self._create_phase_damping_noise()
        elif self.noise_model_type == "pauli_twirl":
            return self._create_pauli_twirl_noise()
        else:
            return self._create_depolarizing_noise()