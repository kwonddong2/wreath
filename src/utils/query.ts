import type { Inputs } from "../types";

const KEYS: Array<keyof Inputs> = [
  "projectedEvents",
  "baseEvents",
  "baseCallCount",
  "baseCallCost",
  "obituarySelectionRate",
  "flowerConversionRate",
  "flowersPerOrder",
  "profitPerFlower",
];

export function readInputsFromQuery(defaults: Inputs): Inputs {
  const params = new URLSearchParams(window.location.search);
  const next = { ...defaults };

  KEYS.forEach((key) => {
    const raw = params.get(key);
    if (!raw) return;
    const value = Number(raw);
    if (Number.isFinite(value)) next[key] = value;
  });

  return next;
}

export function writeInputsToQuery(inputs: Inputs) {
  const params = new URLSearchParams();
  KEYS.forEach((key) => params.set(key, String(inputs[key])));
  window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
}
