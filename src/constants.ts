import type { Inputs } from "./types";

type InputMetaItem = {
  key: keyof Inputs;
  label: string;
  suffix: string;
  step: number;
  min: number;
  max?: number;
  help: string;
};

export const DEFAULT_INPUTS: Inputs = {
  projectedEvents: 931,
  baseEvents: 615,
  baseCallCount: 127,
  baseCallCost: 26750000,
  obituarySelectionRate: 75,
  flowerConversionRate: 42,
  flowersPerOrder: 2.4,
  profitPerFlower: 25500,
};

export const SCENARIO_RATES = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

export const INPUT_META: InputMetaItem[] = [
  {
    key: "projectedEvents",
    label: "6/30 예상 출동",
    suffix: "건",
    step: 1,
    min: 0,
    help: "현재 추세를 반영한 6/30 예상 수도권 출동 수",
  },
  {
    key: "obituarySelectionRate",
    label: "부고 선택율",
    suffix: "%",
    step: 1,
    min: 0,
    max: 100,
    help: "예외 장례식장을 제외하고 실제로 고이 부고를 쓰는 비율",
  },
  {
    key: "flowerConversionRate",
    label: "화환 발생률",
    suffix: "%",
    step: 1,
    min: 0,
    max: 100,
    help: "부고가 올라간 건 중 화환 주문으로 이어지는 비율",
  },
  {
    key: "flowersPerOrder",
    label: "건당 화환 수",
    suffix: "개",
    step: 0.1,
    min: 0,
    help: "주문 1건에서 발생하는 평균 화환 수",
  },
  {
    key: "profitPerFlower",
    label: "화환 개당 평균 수익",
    suffix: "원",
    step: 500,
    min: 0,
    help: "화환 1개 기준 평균 수익",
  },
] as const;
