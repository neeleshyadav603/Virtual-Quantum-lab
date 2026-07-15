import { useEffect, useState } from 'react';

/**
 * Analyzes a quantum circuit to determine gate execution order
 */
<<<<<<< HEAD
export function analyzeCircuitExecution(gates) {
=======
function analyzeCircuitExecution(gates) {
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  if (!gates || gates.length === 0) {
    return [];
  }

  const executionTimeline = [];
  const maxTimeStep = Math.max(...gates.map((g) => g.timeStep));

  for (let t = 0; t <= maxTimeStep; t++) {
    const gatesAtTimeStep = gates.filter((g) => g.timeStep === t);

    if (gatesAtTimeStep.length > 0) {
      executionTimeline.push({
        timeStep: t,
        gates: gatesAtTimeStep.map((g) => g.id),
<<<<<<< HEAD
        count: gatesAtTimeStep.length,
=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      });
    }
  }

  return executionTimeline;
}

/**
 * Hook for managing gate execution animation
 */
export function useGateAnimation(gates, isExecuting) {
  const [executingGateIds, setExecutingGateIds] = useState(new Set());
  const [currentTimeStep, setCurrentTimeStep] = useState(null);
  const [executionTimeline, setExecutionTimeline] = useState([]);

  useEffect(() => {
    const timeline = analyzeCircuitExecution(gates);
    setExecutionTimeline(timeline);
  }, [gates]);

  useEffect(() => {
    if (!isExecuting || executionTimeline.length === 0) {
      setExecutingGateIds(new Set());
      setCurrentTimeStep(null);
      return;
    }

    let timeoutIds = [];
    let timeStepIndex = 0;

    const executeTimeStep = () => {
      if (timeStepIndex >= executionTimeline.length) {
        setExecutingGateIds(new Set());
        setCurrentTimeStep(null);
        return;
      }

      const timeStep = executionTimeline[timeStepIndex];

      setCurrentTimeStep(timeStep.timeStep);
      setExecutingGateIds(new Set(timeStep.gates));

      timeStepIndex++;

      const timeoutId = setTimeout(executeTimeStep, 200);
      timeoutIds.push(timeoutId);
    };

    const startTimeoutId = setTimeout(executeTimeStep, 300);
    timeoutIds.push(startTimeoutId);

    return () => {
      timeoutIds.forEach((id) => clearTimeout(id));
    };
  }, [isExecuting, executionTimeline]);

  return { executingGateIds, currentTimeStep, executionTimeline };
}
<<<<<<< HEAD

/**
 * Component to display gate execution flow indicator
 */
export function GateExecutionIndicator({ step, totalSteps }) {
  return (
    <div className="text-xs text-quantum-primary font-mono">
      Step: {step || '-'} / {totalSteps}
    </div>
  );
}
=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
