export type Inputs = {
  projectedEvents: number;
  baseEvents: number;
  baseCallCount: number;
  baseCallCost: number;
  obituarySelectionRate: number;
  flowerConversionRate: number;
  flowersPerOrder: number;
  profitPerFlower: number;
};

export type Scenario = {
  rate: number;
  gap: number;
  flowers: number;
  orders: number;
  tier: string;
};

export type InsightItem = {
  title: string;
  description: string;
  tone: "blue" | "green" | "amber" | "berry";
};

export type ExecutionItem = {
  priority: string;
  title: string;
  body: string;
};

export type SummaryMetrics = {
  callRate: number;
  callCostPerCall: number;
  projectedCallCount: number;
  projectedCallCost: number;
  eligibleObituaries: number;
  expectedOrders: number;
  expectedFlowers: number;
  expectedRevenue: number;
  revenuePerEvent: number;
  replacementCapacity: number;
  maxCoverRate: number;
};
