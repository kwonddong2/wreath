import { useEffect, useMemo, useState } from "react";
import { DEFAULT_INPUTS } from "../constants";
import type { Inputs } from "../types";
import { readInputsFromQuery, writeInputsToQuery } from "../utils/query";
import {
  buildExecutionPriorities,
  buildInsights,
  calculateScenarios,
  calculateSummary,
  sanitizeInputs,
} from "../utils/simulation";

export function useSimulationState() {
  const [inputs, setInputs] = useState<Inputs>(() => sanitizeInputs(readInputsFromQuery(DEFAULT_INPUTS)));

  useEffect(() => {
    writeInputsToQuery(inputs);
  }, [inputs]);

  const summary = useMemo(() => calculateSummary(inputs), [inputs]);
  const scenarios = useMemo(() => calculateScenarios(inputs, summary), [inputs, summary]);
  const insights = useMemo(() => buildInsights(inputs, summary, scenarios), [inputs, summary, scenarios]);
  const priorities = useMemo(() => buildExecutionPriorities(inputs, scenarios), [inputs, scenarios]);

  function updateInput<K extends keyof Inputs>(key: K, value: number) {
    setInputs((prev) => sanitizeInputs({ ...prev, [key]: value }));
  }

  function resetInputs() {
    setInputs(DEFAULT_INPUTS);
  }

  return { inputs, updateInput, resetInputs, summary, scenarios, insights, priorities };
}
