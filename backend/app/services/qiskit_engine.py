from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister, transpile
<<<<<<< HEAD
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, depolarizing_error, thermal_relaxation_error, amplitude_damping_error, phase_damping_error, pauli_error
=======
from qiskit.quantum_info import Statevector, partial_trace
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, depolarizing_error, pauli_error
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
import numpy as np
from typing import List, Dict, Optional
import time

<<<<<<< HEAD
=======
from app.config import settings
from app.services.circuit_export import gate_timestep, normalize_controls, sort_gates

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

class QuantumSimulator:
    """Quantum simulator using Qiskit"""

<<<<<<< HEAD
    VALID_GATES = {
        "h","x","y","z","s","t",
        "rx","ry","rz",
        "cx","cz","swap"
    }
=======
    SINGLE_QUBIT_GATES = {"h", "x", "y", "z", "s", "t", "rx", "ry", "rz", "measure"}
    TWO_QUBIT_GATES = {"cx", "cz", "swap"}
    THREE_QUBIT_GATES = {"ccx", "toffoli"}
    VALID_GATES = SINGLE_QUBIT_GATES | TWO_QUBIT_GATES | THREE_QUBIT_GATES
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    def __init__(self, shots: int = 1024, use_noise: bool = False, noise_model_type: Optional[str] = None):
        self.shots = shots
        self.use_noise = use_noise
<<<<<<< HEAD
        self.noise_model_type = noise_model_type or "depolarizing"
        self.simulator = AerSimulator()
        self.statevector_sim = AerSimulator(method="statevector")

    def build_circuit(self, num_qubits: int, gates: List[Dict]) -> QuantumCircuit:
=======
        self.noise_model_type = (noise_model_type or settings.NOISE_MODEL_TYPE).lower()
        self.noise_probability = settings.NOISE_PROBABILITY
        self.simulator = AerSimulator(method="density_matrix") if use_noise else AerSimulator()
        self.statevector_sim = AerSimulator(method="statevector")

    def build_circuit(self, num_qubits: int, gates: List[Dict], include_measurements: bool = True) -> QuantumCircuit:
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        """Build quantum circuit"""

        qr = QuantumRegister(num_qubits, 'q')
        cr = ClassicalRegister(num_qubits, 'c')

        qc = QuantumCircuit(qr, cr)

<<<<<<< HEAD
        for gate_data in gates:
            self._add_gate(qc, gate_data)

        qc.measure(qr, cr)
=======
        for gate_data in sort_gates(gates):
            self._add_gate(qc, gate_data)

        if include_measurements:
            qc.measure(qr, cr)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

        return qc

    def _add_gate(self, qc: QuantumCircuit, gate_data: Dict):
        """Add gate to circuit"""

<<<<<<< HEAD
        gate_type = gate_data.get("gate")
        target = gate_data.get("target")
        control = gate_data.get("control")
=======
        gate_type = str(gate_data.get("gate", "")).lower()
        target = gate_data.get("target")
        controls = normalize_controls(gate_data)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        parameter = gate_data.get("parameter")

        if gate_type not in self.VALID_GATES:
            raise ValueError(f"Unsupported gate: {gate_type}")

<<<<<<< HEAD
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
=======
        if gate_type == "measure":
            return

        self._validate_qubit("target", target, qc.num_qubits)

        for control in controls:
            self._validate_qubit("control", control, qc.num_qubits)

        if target in controls:
            raise ValueError("Control and target qubits must be different")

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
            qc.cx(self._require_controls(gate_type, controls, 1)[0], target)

        elif gate_type == "cz":
            qc.cz(self._require_controls(gate_type, controls, 1)[0], target)

        elif gate_type == "swap":
            qc.swap(self._require_controls(gate_type, controls, 1)[0], target)

        elif gate_type in {"ccx", "toffoli"}:
            c0, c1 = self._require_controls(gate_type, controls, 2)
            qc.ccx(c0, c1, target)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

    def simulate(self, num_qubits: int, gates: List[Dict]) -> Dict:
        """Run quantum simulation"""

        start_time = time.time()

<<<<<<< HEAD
        qc = self.build_circuit(num_qubits, gates)
=======
        qc = self.build_circuit(num_qubits, gates, include_measurements=True)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

        noise_model = None

        if self.use_noise:
            noise_model = self._create_noise_model()

<<<<<<< HEAD
        compiled = transpile(qc, self.simulator)
=======
        compiled = transpile(qc, self.simulator, optimization_level=settings.OPTIMIZATION_LEVEL)
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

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
<<<<<<< HEAD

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
=======
        bloch_vectors = []
        evolution = []
        visualization_messages = []

        if num_qubits <= settings.MAX_STATEVECTOR_QUBITS:
            try:
                statevector = self._statevector_for_gates(num_qubits, gates)
                bloch_vectors = self._bloch_vectors_from_statevector(statevector, num_qubits)
                bloch = bloch_vectors[0] if len(bloch_vectors) == 1 else None
                evolution = self._simulate_evolution(num_qubits, gates)
            except Exception as e:
                print("Statevector error:", e)
        else:
            visualization_messages.append(
                f"Statevector and Bloch data are disabled above "
                f"{settings.MAX_STATEVECTOR_QUBITS} qubits for stability."
            )

        if self.use_noise:
            visualization_messages.append(
                "Statevector and Bloch views are derived from the ideal circuit while counts reflect the noisy run."
            )
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

        execution_time = time.time() - start_time

        return {
            "probabilities": probabilities,
            "counts": counts,
            "statevector": statevector,
            "bloch": bloch,
<<<<<<< HEAD
            "execution_time": execution_time
=======
            "bloch_vectors": bloch_vectors,
            "evolution": evolution,
            "execution_time": execution_time,
            "backend_used": "aer_simulator_density_matrix" if self.use_noise else "aer_simulator",
            "noise_model": self.noise_model_type if self.use_noise else None,
            "visualization_warning": " ".join(visualization_messages) if visualization_messages else None,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        }

    def _create_noise_model(self):
        """Create noise model based on specified type"""

        if self.noise_model_type == "depolarizing":
            return self._create_depolarizing_noise()
<<<<<<< HEAD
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
=======
        elif self.noise_model_type in {"bit_flip", "bit-flip", "bitflip"}:
            return self._create_pauli_noise("X")
        elif self.noise_model_type in {"phase_flip", "phase-flip", "phaseflip"}:
            return self._create_pauli_noise("Z")
        else:
            return self._create_depolarizing_noise()

    def _create_depolarizing_noise(self):
        """Create a stable depolarizing noise model for the supported gates."""

        noise_model = NoiseModel()
        p = self.noise_probability
        single_gate_names = sorted(self.SINGLE_QUBIT_GATES - {"measure"})
        two_gate_names = sorted(self.TWO_QUBIT_GATES)

        noise_model.add_all_qubit_quantum_error(depolarizing_error(p, 1), single_gate_names)
        noise_model.add_all_qubit_quantum_error(depolarizing_error(min(p * 2, 0.25), 2), two_gate_names)
        noise_model.add_all_qubit_quantum_error(depolarizing_error(min(p * 3, 0.5), 3), ["ccx"])

        return noise_model

    def _create_pauli_noise(self, pauli: str):
        """Create bit-flip or phase-flip noise for one- and two-qubit gates."""

        noise_model = NoiseModel()
        p = self.noise_probability
        single_error = pauli_error([(pauli, p), ("I", 1 - p)])
        two_error = single_error.tensor(single_error)
        three_error = two_error.tensor(single_error)
        single_gate_names = sorted(self.SINGLE_QUBIT_GATES - {"measure"})
        two_gate_names = sorted(self.TWO_QUBIT_GATES)

        noise_model.add_all_qubit_quantum_error(single_error, single_gate_names)
        noise_model.add_all_qubit_quantum_error(two_error, two_gate_names)
        noise_model.add_all_qubit_quantum_error(three_error, ["ccx"])

        return noise_model

    def _statevector_for_gates(self, num_qubits: int, gates: List[Dict]):
        qc_sv = QuantumCircuit(num_qubits)

        for gate_data in sort_gates(gates):
            self._add_gate(qc_sv, gate_data)

        qc_sv.save_statevector()

        compiled_sv = transpile(qc_sv, self.statevector_sim, optimization_level=settings.OPTIMIZATION_LEVEL)
        result_sv = self.statevector_sim.run(compiled_sv).result()
        sv = result_sv.get_statevector(compiled_sv)

        return self._serialize_statevector(sv)

    def _simulate_evolution(self, num_qubits: int, gates: List[Dict]):
        sorted_gates = sort_gates(gates)
        initial_statevector = self._statevector_for_gates(num_qubits, [])
        initial_probabilities = self._probabilities_from_statevector(initial_statevector, num_qubits)
        initial_bloch_vectors = self._bloch_vectors_from_statevector(initial_statevector, num_qubits)
        evolution = [
            {
                "step": -1,
                "label": "Initial",
                "applied_gates": [],
                "statevector": initial_statevector,
                "probabilities": initial_probabilities,
                "bloch": initial_bloch_vectors[0] if len(initial_bloch_vectors) == 1 else None,
                "bloch_vectors": initial_bloch_vectors,
                "layer": -1,
                "gate": None,
                "gate_id": None,
                "explanation": "Initial state prepared in |0...0> before any gate is applied.",
                "transition_summary": "System is in the initialized computational basis state.",
            }
        ]

        applied: List[Dict] = []
        previous_probabilities = initial_probabilities
        for index, gate in enumerate(sorted_gates, start=1):
            applied.append(gate)
            layer = gate_timestep(gate, index - 1)
            step_statevector = self._statevector_for_gates(num_qubits, applied)
            step_probabilities = self._probabilities_from_statevector(step_statevector, num_qubits)
            step_bloch_vectors = self._bloch_vectors_from_statevector(step_statevector, num_qubits)
            evolution.append(
                {
                    "step": index,
                    "label": f"Step {index}",
                    "applied_gates": [self._gate_label(item) for item in applied],
                    "statevector": step_statevector,
                    "probabilities": step_probabilities,
                    "bloch": step_bloch_vectors[0] if len(step_bloch_vectors) == 1 else None,
                    "bloch_vectors": step_bloch_vectors,
                    "layer": layer,
                    "gate": self._gate_label(gate),
                    "gate_id": gate.get("id"),
                    "explanation": self._gate_explanation(gate),
                    "transition_summary": self._transition_summary(previous_probabilities, step_probabilities),
                }
            )
            previous_probabilities = step_probabilities

        return evolution

    def _require_controls(self, gate_type: str, controls: List[int], expected: int):
        if len(controls) != expected:
            raise ValueError(f"{gate_type} requires {expected} control qubit(s)")

        if len(set(controls)) != len(controls):
            raise ValueError("Control qubits must be unique")

        return controls

    def _validate_qubit(self, label: str, value: Optional[int], num_qubits: int):
        if value is None:
            raise ValueError(f"{label.capitalize()} qubit is required")

        if value < 0 or value >= num_qubits:
            raise ValueError(f"{label.capitalize()} qubit out of range")

    def _serialize_statevector(self, statevector):
        return [
            {
                "real": float(amp.real),
                "imag": float(amp.imag)
            }
            for amp in statevector
        ]

    def _probabilities_from_statevector(self, statevector, num_qubits: int):
        probabilities = {}

        for index, amplitude in enumerate(statevector or []):
            real = amplitude.get("real", 0.0)
            imag = amplitude.get("imag", 0.0)
            probability = (real ** 2) + (imag ** 2)

            if probability < 1e-9:
                continue

            basis_state = format(index, f"0{num_qubits}b")
            probabilities[basis_state] = float(probability)

        return probabilities

    def _bloch_vectors_from_statevector(self, statevector, num_qubits: int):
        if not statevector:
            return []

        amplitudes = np.array(
            [complex(item.get("real", 0.0), item.get("imag", 0.0)) for item in statevector],
            dtype=complex,
        )
        full_state = Statevector(amplitudes)
        bloch_vectors = []

        for qubit in range(num_qubits):
            traced_out = [index for index in range(num_qubits) if index != qubit]
            if traced_out:
                reduced_state = partial_trace(full_state, traced_out)
                matrix = np.asarray(reduced_state.data, dtype=complex)
            else:
                matrix = np.outer(amplitudes, np.conjugate(amplitudes))
            off_diagonal = matrix[0, 1]

            bloch_vectors.append(
                {
                    "qubit": qubit,
                    "x": float(2 * np.real(off_diagonal)),
                    "y": float(-2 * np.imag(off_diagonal)),
                    "z": float(np.real(matrix[0, 0] - matrix[1, 1])),
                }
            )

        return bloch_vectors

    def _bloch_from_statevector(self, statevector):
        if not statevector or len(statevector) != 2:
            return None

        alpha = complex(statevector[0]["real"], statevector[0]["imag"])
        beta = complex(statevector[1]["real"], statevector[1]["imag"])

        return {
            "x": float(2 * np.real(np.conj(alpha) * beta)),
            "y": float(2 * np.imag(np.conj(beta) * alpha)),
            "z": float(np.abs(alpha) ** 2 - np.abs(beta) ** 2)
        }

    def _gate_label(self, gate: Dict):
        controls = normalize_controls(gate)
        control_text = ",".join(f"q{control}" for control in controls)

        if control_text:
            return f"{gate.get('gate', '').upper()}({control_text}->q{gate.get('target')})"

        return f"{gate.get('gate', '').upper()}(q{gate.get('target')})"

    def _gate_explanation(self, gate: Dict):
        gate_type = str(gate.get("gate", "")).lower()
        target = gate.get("target")
        controls = normalize_controls(gate)
        if gate_type == "h":
            return f"H gate on q{target} creates superposition."
        if gate_type == "x":
            return f"X gate on q{target} flips the qubit between |0> and |1>."
        if gate_type == "y":
            return f"Y gate on q{target} rotates amplitude and phase together."
        if gate_type == "z":
            return f"Z gate on q{target} adds a phase flip to the |1> component."
        if gate_type == "s":
            return f"S gate on q{target} adds a quarter-turn phase."
        if gate_type == "t":
            return f"T gate on q{target} adds an eighth-turn phase."
        if gate_type == "rx":
            return f"RX rotates q{target} around the X axis."
        if gate_type == "ry":
            return f"RY rotates q{target} around the Y axis."
        if gate_type == "rz":
            return f"RZ rotates q{target} around the Z axis."
        if gate_type == "cx" and controls:
            return f"CNOT uses q{controls[0]} to conditionally flip q{target}, which can create entanglement."
        if gate_type == "cz" and controls:
            return f"CZ applies a conditional phase between q{controls[0]} and q{target}."
        if gate_type == "swap" and controls:
            return f"SWAP exchanges the quantum states of q{controls[0]} and q{target}."
        if gate_type in {"ccx", "toffoli"} and len(controls) >= 2:
            return (
                f"{gate_type.upper()} uses q{controls[0]} and q{controls[1]} as controls to flip q{target} "
                f"only when both controls are |1>."
            )

        return f"{gate_type.upper()} updates the quantum state on q{target}."

    def _transition_summary(self, previous_probabilities: Dict[str, float], current_probabilities: Dict[str, float]):
        previous_dominant = self._dominant_states(previous_probabilities)
        current_dominant = self._dominant_states(current_probabilities)

        if not previous_dominant and not current_dominant:
            return "State amplitudes remain below the display threshold."

        previous_labels = ", ".join(previous_dominant) or "no dominant basis states"
        current_labels = ", ".join(current_dominant) or "no dominant basis states"

        if previous_dominant == current_dominant:
            return f"Amplitude and phase redistributed while the dominant basis states stayed near {current_labels}."

        return f"Dominant basis states shifted from {previous_labels} to {current_labels}."

    def _dominant_states(self, probabilities: Dict[str, float], limit: int = 3):
        sorted_states = sorted(
            probabilities.items(),
            key=lambda item: item[1],
            reverse=True,
        )

        return [f"|{state}>" for state, probability in sorted_states[:limit] if probability >= 0.05]
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
