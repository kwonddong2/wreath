import { useMemo, useState } from "react";
import { Card } from "./components/Card";
import { InputPanel } from "./components/InputPanel";
import { ScenarioChart } from "./components/ScenarioChart";
import { ScenarioTable } from "./components/ScenarioTable";
import { Shell } from "./components/Shell";
import { useSimulationState } from "./hooks/useSimulationState";
import { formatCompactWon, formatCurrency, formatNumber, formatPercent } from "./utils/format";

const SECTIONS = [
  { id: "overview", label: "종합 현황" },
  { id: "spotlight", label: "핵심 시나리오" },
  { id: "chart", label: "감소 추이" },
  { id: "table", label: "상세 표" },
  { id: "assumption", label: "가정값" },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function emphasis(rate: number) {
  if (rate === 40) return "border-cyan-400/40 bg-cyan-400/10";
  if (rate === 50) return "border-emerald-400/40 bg-emerald-400/10";
  return "border-violet-400/40 bg-violet-400/10";
}

export default function App() {
  const { inputs, updateInput, resetInputs, summary, scenarios, priorities } = useSimulationState();
  const [copyLabel, setCopyLabel] = useState("현재 설정 복사");

  const scenario40 = scenarios.find((item) => item.rate === 40) ?? scenarios[3];
  const scenario50 = scenarios.find((item) => item.rate === 50) ?? scenarios[4];
  const scenario100 = scenarios.find((item) => item.rate === 100) ?? scenarios[scenarios.length - 1];
  const spotlight = [scenario40, scenario50, scenario100];

  const orderProfit = useMemo(() => inputs.flowersPerOrder * inputs.profitPerFlower, [inputs.flowersPerOrder, inputs.profitPerFlower]);

  async function copyCurrentUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyLabel("복사 완료");
      window.setTimeout(() => setCopyLabel("현재 설정 복사"), 1500);
    } catch {
      setCopyLabel("복사 실패");
      window.setTimeout(() => setCopyLabel("현재 설정 복사"), 1500);
    }
  }

  return (
    <Shell
      header={
        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">LIVE · CALL REPLACEMENT DASHBOARD</div>
          <h1 className="text-3xl font-bold tracking-tight text-cyan-300 sm:text-5xl">콜비 대체 시뮬레이터</h1>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-400 sm:text-base">
            원본 기준인 <span className="font-semibold text-slate-200">615건 / 콜 127건 / 콜비 2,675만원</span>에서 콜 발생률과 콜 1건당 비용을 계산하고,
            이를 6/30 예상 출동에 다시 적용해 현재 예상 콜 비용을 구합니다. 그 뒤 콜비 감소분을 화환 수익으로 얼마나 메울 수 있는지 계산합니다.
          </p>
          <div className="mt-3 text-sm text-slate-500">
            원본 기준 고정: 행사 {formatNumber(inputs.baseEvents)}건 · 콜 {formatNumber(inputs.baseCallCount)}건 · 콜비 {formatCompactWon(inputs.baseCallCost)}
          </div>
        </div>
      }
      actions={
        <>
          <button
            type="button"
            onClick={copyCurrentUrl}
            className="rounded-full border border-[#23324c] bg-[#101827] px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            {copyLabel}
          </button>
          <div className="rounded-full border border-[#1f6f8b]/40 bg-[#0d1c28] px-5 py-3 text-sm font-medium text-cyan-300">URL 공유 가능</div>
        </>
      }
    >
      <div className="mb-6 flex flex-wrap gap-3 rounded-[22px] border border-[#1d2940] bg-[#111827] p-2">
        {SECTIONS.map((section, index) => (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollToSection(section.id)}
            className={`rounded-2xl px-5 py-3 text-sm font-semibold transition ${
              index === 0 ? "bg-[linear-gradient(135deg,#16324b,#0f3f37)] text-white" : "text-slate-300 hover:bg-[#162134] hover:text-cyan-300"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>

      <div id="overview" className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden bg-[linear-gradient(135deg,#0f1727_0%,#132238_45%,#163a63_100%)]">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-400">핵심 브리프</div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                현재 기준 예상 콜 비용을 먼저 잡고, 그 감소분을 화환으로 메우는 구조입니다.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                이 화면에서는 원본 기준값을 그대로 쓰지 않고, 원본에서 계산한 콜 발생률을 현재 예상 출동에 다시 적용합니다.
                그래서 콜 비용도 현재 기준에 맞는 값으로 자동 계산됩니다.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-4">
                <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">원본 행사</div>
                  <div className="mt-2 text-3xl font-bold text-white">{formatNumber(inputs.baseEvents)}건</div>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">원본 콜 건수</div>
                  <div className="mt-2 text-3xl font-bold text-white">{formatNumber(inputs.baseCallCount)}건</div>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">콜 발생률</div>
                  <div className="mt-2 text-3xl font-bold text-white">{formatPercent(summary.callRate)}</div>
                </div>
                <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">콜 1건당 비용</div>
                  <div className="mt-2 text-3xl font-bold text-white">{formatCompactWon(summary.callCostPerCall)}</div>
                </div>
              </div>
            </div>

            <div className="rounded-[22px] border border-cyan-400/15 bg-[#0c1422]/80 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">현재 계산 기준</div>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#1f2a3d] pb-3 text-sm">
                  <span className="text-slate-400">6/30 예상 출동</span>
                  <span className="font-semibold text-white">{formatNumber(inputs.projectedEvents)}건</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#1f2a3d] pb-3 text-sm">
                  <span className="text-slate-400">예상 콜 건수</span>
                  <span className="font-semibold text-white">{formatNumber(summary.projectedCallCount)}건</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#1f2a3d] pb-3 text-sm">
                  <span className="text-slate-400">예상 콜 비용</span>
                  <span className="font-semibold text-white">{formatCompactWon(summary.projectedCallCost)}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#1f2a3d] pb-3 text-sm">
                  <span className="text-slate-400">부고 선택율</span>
                  <span className="font-semibold text-white">{formatPercent(inputs.obituarySelectionRate)}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#1f2a3d] pb-3 text-sm">
                  <span className="text-slate-400">화환 발생률</span>
                  <span className="font-semibold text-white">{formatPercent(inputs.flowerConversionRate)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">주문 1건당 기대 수익</span>
                  <span className="font-semibold text-cyan-300">{formatCompactWon(orderProfit)}</span>
                </div>
              </div>

              <div className="mt-5 rounded-[20px] border border-emerald-400/20 bg-emerald-400/10 p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">6/30 기준 예상 화환 총수익</div>
                <div className="mt-2 text-3xl font-bold text-white">{formatCompactWon(summary.expectedRevenue)}</div>
                <div className="mt-2 text-sm text-slate-300">
                  예상 부고 사용 가능 {formatNumber(summary.eligibleObituaries)}건 · 예상 주문 {formatNumber(summary.expectedOrders)}건
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-[#111827]">
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-400">한 줄 요약</div>
          <div className="mt-4 space-y-4">
            <div className="rounded-[20px] border border-cyan-400/25 bg-cyan-400/10 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">40% 감소</div>
              <p className="mt-2 text-base font-semibold leading-7 text-white">
                현재 예상 콜 비용이 40% 줄면 {formatCompactWon(scenario40.gap)}를 메워야 하고, 화환 주문이 최소 {formatNumber(scenario40.orders)}건 더 필요합니다.
              </p>
            </div>
            <div className="rounded-[20px] border border-emerald-400/25 bg-emerald-400/10 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">50% 감소</div>
              <p className="mt-2 text-base font-semibold leading-7 text-white">
                현재 예상 콜 비용이 50% 줄면 {formatCompactWon(scenario50.gap)}를 메워야 하고, 화환 주문이 최소 {formatNumber(scenario50.orders)}건 더 필요합니다.
              </p>
            </div>
            <div className="rounded-[20px] border border-[#28344a] bg-[#0f1725] p-4 text-sm leading-7 text-slate-300">
              행사 대비 비중은 제거했습니다. 팀이 이해해야 하는 핵심 숫자는 결국 <span className="font-semibold text-white">추가 주문 몇 건이 필요한가</span>입니다.
            </div>
          </div>
        </Card>
      </div>

      <div id="spotlight" className="mt-6 grid gap-4 lg:grid-cols-3">
        {spotlight.map((scenario) => (
          <Card key={scenario.rate} className={`border ${emphasis(scenario.rate)}`}>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">콜비 {scenario.rate}% 감소 시</div>
            <div className="mt-3 text-3xl font-bold text-white">{formatCompactWon(scenario.gap)}</div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[18px] border border-[#263249] bg-[#0d1523] p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">필요 화환 수</div>
                <div className="mt-2 text-2xl font-bold text-white">{formatNumber(scenario.flowers)}개</div>
              </div>
              <div className="rounded-[18px] border border-[#263249] bg-[#0d1523] p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">필요 추가 주문</div>
                <div className="mt-2 text-2xl font-bold text-white">{formatNumber(scenario.orders)}건</div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-slate-400">목표 구분</span>
              <span className="font-semibold text-cyan-300">{scenario.tier}</span>
            </div>
          </Card>
        ))}
      </div>

      <div id="chart" className="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ScenarioChart scenarios={scenarios} />
        <Card>
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">해석 포인트</div>
          <div className="mt-4 space-y-4">
            <div className="rounded-[18px] border border-[#263249] bg-[#0d1523] p-4">
              <div className="text-sm font-semibold text-white">1. 콜 비용은 자동 재계산됩니다</div>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                원본 기준 615건 / 콜 127건 / 콜비 2,675만원에서 계산한 콜 발생률과 콜 1건당 비용을 6/30 예상 출동에 다시 적용합니다.
              </p>
            </div>
            <div className="rounded-[18px] border border-[#263249] bg-[#0d1523] p-4">
              <div className="text-sm font-semibold text-white">2. 상세 표는 추가 주문 건수 중심입니다</div>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                팀 설명용으로 더 명확하도록 행사 대비 필요 비중은 제거했고, 추가 주문 건수만 남겼습니다.
              </p>
            </div>
            <div className="rounded-[18px] border border-[#263249] bg-[#0d1523] p-4">
              <div className="text-sm font-semibold text-white">3. 현재 주문 1건당 기대 수익</div>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                현재 가정에서는 주문 1건당 기대 수익이 {formatCompactWon(orderProfit)}입니다. 이 값이 필요한 주문 건수를 좌우합니다.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div id="table" className="mt-6">
        <ScenarioTable scenarios={scenarios} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">실행 우선순위</div>
          <div className="mt-4 space-y-4">
            {priorities.map((item) => (
              <div key={item.title} className="rounded-[18px] border border-[#263249] bg-[#0d1523] p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-300">{item.priority}</span>
                  <div className="text-base font-semibold text-white">{item.title}</div>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>
        </Card>

        <div id="assumption">
          <InputPanel inputs={inputs} onChange={updateInput} onReset={resetInputs} />
        </div>
      </div>
    </Shell>
  );
}
