import { useEffect, useState } from 'react';

/**
 * Analyzes a quantum circuit to determine gate execution order
 */
function analyzeCircuitExecution(gates) {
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
