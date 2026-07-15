export function normalizeControls(gate) {
  if (Array.isArray(gate?.controls) && gate.controls.length > 0) {
    return [...new Set(gate.controls.filter((control) => control !== null && control !== undefined))];
  }

  return gate?.control !== null && gate?.control !== undefined ? [gate.control] : [];
}

export function getGateQubits(gate) {
  return [gate.target, ...normalizeControls(gate)];
}

export function sortGates(gates = []) {
  return [...gates].sort((left, right) => {
    const leftStep = left.timeStep ?? 0;
    const rightStep = right.timeStep ?? 0;

    if (leftStep !== rightStep) {
      return leftStep - rightStep;
    }

    return (left.target ?? 0) - (right.target ?? 0);
  });
}

export function getMaxTimeStep(gates = []) {
  if (!gates.length) {
    return 0;
  }

  return Math.max(...gates.map((gate) => gate.timeStep ?? 0));
}

export function createGateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

export function createGateInstance(gateTemplate, { target, timeStep, controls = [], parameter = null }) {
  return {
    id: createGateId(),
    gate: gateTemplate.name,
    target,
    control: controls.length > 0 ? controls[0] : null,
    controls,
    timeStep,
    parameter: gateTemplate.parameterized ? parameter ?? Math.PI / 4 : parameter,
  };
}

export function getGateLabel(gate) {
  const controls = normalizeControls(gate);
  if (controls.length > 0) {
    return `${String(gate.gate).toUpperCase()}(${controls.map((control) => `q${control}`).join(', ')} -> q${gate.target})`;
  }

  return `${String(gate.gate).toUpperCase()}(q${gate.target})`;
}

export function formatBasisState(index, width) {
  return index.toString(2).padStart(width, '0');
}
