import { SCENARIO_RATES } from "../constants";
import type { ExecutionItem, InsightItem, Inputs, Scenario, SummaryMetrics } from "../types";

function toRatio(value: number) {
  return value / 100;
}

export function clamp(value: number, min = 0, max = Number.POSITIVE_INFINITY) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function sanitizeInputs(inputs: Inputs): Inputs {
  return {
    projectedEvents: clamp(inputs.projectedEvents),
    baseEvents: clamp(inputs.baseEvents),
    baseCallCount: clamp(inputs.baseCallCount),
    baseCallCost: clamp(inputs.baseCallCost),
    obituarySelectionRate: clamp(inputs.obituarySelectionRate, 0, 100),
    flowerConversionRate: clamp(inputs.flowerConversionRate, 0, 100),
    flowersPerOrder: clamp(inputs.flowersPerOrder),
    profitPerFlower: clamp(inputs.profitPerFlower),
  };
}

export function calculateSummary(inputs: Inputs): SummaryMetrics {
  const callRate = inputs.baseEvents > 0 ? (inputs.baseCallCount / inputs.baseEvents) * 100 : 0;
  const callCostPerCall = inputs.baseCallCount > 0 ? inputs.baseCallCost / inputs.baseCallCount : 0;
  const projectedCallCount = inputs.projectedEvents * (callRate / 100);
  const projectedCallCost = projectedCallCount * callCostPerCall;
  const eligibleObituaries = inputs.projectedEvents * toRatio(inputs.obituarySelectionRate);
  const expectedOrders = eligibleObituaries * toRatio(inputs.flowerConversionRate);
  const expectedFlowers = expectedOrders * inputs.flowersPerOrder;
  const expectedRevenue = expectedFlowers * inputs.profitPerFlower;
  const revenuePerEvent =
    toRatio(inputs.obituarySelectionRate) *
    toRatio(inputs.flowerConversionRate) *
    inputs.flowersPerOrder *
    inputs.profitPerFlower;
  const replacementCapacity = projectedCallCost > 0 ? (expectedRevenue / projectedCallCost) * 100 : 0;

  return {
    callRate,
    callCostPerCall,
    projectedCallCount,
    projectedCallCost,
    eligibleObituaries,
    expectedOrders,
    expectedFlowers,
    expectedRevenue,
    revenuePerEvent,
    replacementCapacity,
    maxCoverRate: Math.min(replacementCapacity, 100),
  };
}

function classifyTier(rate: number, orders: number) {
  if (rate <= 30 && orders <= 120) return "현실 목표";
  if (rate <= 60 && orders <= 260) return "핵심 목표";
  if (rate <= 80 && orders <= 420) return "도전 목표";
  return "확장 목표";
}

export function calculateScenarios(inputs: Inputs, summary: SummaryMetrics): Scenario[] {
  return SCENARIO_RATES.map((rate) => {
    const gap = summary.projectedCallCost * (rate / 100);
    const flowers = inputs.profitPerFlower > 0 ? Math.ceil(gap / inputs.profitPerFlower) : 0;
    const orders = inputs.flowersPerOrder > 0 ? Math.ceil(flowers / inputs.flowersPerOrder) : 0;
    return { rate, gap, flowers, orders, tier: classifyTier(rate, orders) };
  });
}

export function buildInsights(inputs: Inputs, summary: SummaryMetrics, scenarios: Scenario[]): InsightItem[] {
  const s40 = scenarios.find((scenario) => scenario.rate === 40) ?? scenarios[3];
  const s50 = scenarios.find((scenario) => scenario.rate === 50) ?? scenarios[4];

  return [
    {
      title: "예상 콜 비용 기준",
      description: `원본 기준 615건 / 콜 127건 / 콜비 2,675만원에서 계산한 콜 발생률 ${summary.callRate.toFixed(1)}%를 6/30 예상 출동 ${Math.round(inputs.projectedEvents)}건에 적용합니다.`,
      tone: "blue",
    },
    {
      title: "현재 예상 콜 비용",
      description: `현재 기준 예상 콜 건수는 약 ${Math.round(summary.projectedCallCount)}건, 예상 콜 비용은 약 ${Math.round(summary.projectedCallCost).toLocaleString("ko-KR")}원입니다.`,
      tone: "green",
    },
    {
      title: "핵심 시나리오",
      description: `40% 감소 시 추가 주문 ${s40.orders}건, 50% 감소 시 추가 주문 ${s50.orders}건이 필요합니다.`,
      tone: "amber",
    },
  ];
}

export function buildExecutionPriorities(inputs: Inputs, scenarios: Scenario[]): ExecutionItem[] {
  const s40 = scenarios.find((scenario) => scenario.rate === 40) ?? scenarios[3];
  const s50 = scenarios.find((scenario) => scenario.rate === 50) ?? scenarios[4];
  const s70 = scenarios.find((scenario) => scenario.rate === 70) ?? scenarios[6];

  return [
    {
      priority: "1순위",
      title: "부고 선택율 유지",
      body: `부고 선택율 ${inputs.obituarySelectionRate}%는 실제 예외를 제외한 사용 가능 비율입니다. 이 수치가 내려가면 40% 감소 시나리오 대응력이 바로 떨어집니다.`,
    },
    {
      priority: "2순위",
      title: "화환 발생률 개선",
      body: `현재 화환 발생률 ${inputs.flowerConversionRate}% 기준으로 50% 감소 시 주문 ${s50.orders}건이 필요합니다. 전환율 개선이 가장 직접적인 레버입니다.`,
    },
    {
      priority: "3순위",
      title: "상한선 관리",
      body: `${s70.rate}% 이상 감소 시 필요한 주문이 ${s70.orders}건 수준으로 빠르게 커집니다. 이 구간은 별도 집중 대응이 필요합니다.`,
    },
  ];
}
