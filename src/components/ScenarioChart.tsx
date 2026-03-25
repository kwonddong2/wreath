import type { Scenario } from "../types";
import { formatCompactWon, formatNumber } from "../utils/format";
import { Card } from "./Card";

type ScenarioChartProps = {
  scenarios: Scenario[];
};

export function ScenarioChart({ scenarios }: ScenarioChartProps) {
  const maxOrders = Math.max(...scenarios.map((item) => item.orders), 1);
  const points = scenarios
    .map((scenario, index) => {
      const x = 50 + index * 72;
      const y = 240 - (scenario.orders / maxOrders) * 170;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <Card
      title="감소율별 필요 주문량"
      subtitle="예상 콜 비용이 줄어드는 만큼, 실제로 추가 확보해야 하는 주문 건수가 어떻게 늘어나는지 보여줍니다."
    >
      <div className="rounded-[24px] border border-[#223047] bg-[#0d1523] p-4">
        <div className="relative h-[320px] overflow-hidden rounded-[20px] border border-[#1d2940] bg-[linear-gradient(180deg,rgba(17,25,39,0.98)_0%,rgba(15,23,37,0.96)_100%)]">
          <div className="absolute inset-0">
            {[0, 1, 2, 3].map((line) => (
              <div
                key={line}
                className="absolute left-0 right-0 border-t border-dashed border-[#21314a]"
                style={{ top: `${50 + line * 56}px` }}
              />
            ))}
          </div>
          <svg viewBox="0 0 760 280" className="absolute inset-0 h-full w-full">
            <polyline
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="3"
              points={points}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {scenarios.map((scenario, index) => {
              const x = 50 + index * 72;
              const y = 240 - (scenario.orders / maxOrders) * 170;
              return <circle key={scenario.rate} cx={x} cy={y} r="4.5" fill="#a7f3d0" stroke="#2dd4bf" strokeWidth="2" />;
            })}
          </svg>

          <div className="absolute inset-x-6 bottom-10 flex items-end justify-between gap-3">
            {scenarios.map((scenario) => {
              const barHeight = `${(scenario.orders / maxOrders) * 170}px`;
              const active = scenario.rate === 40 || scenario.rate === 50;
              return (
                <div key={scenario.rate} className="flex flex-1 flex-col items-center gap-3">
                  <div className="relative flex h-[180px] w-full items-end justify-center">
                    <div
                      className={`w-full max-w-[42px] rounded-t-[8px] ${
                        active ? "bg-[linear-gradient(180deg,#6fb4ff,#4b7dc4)]" : "bg-[linear-gradient(180deg,#5f8fd0,#426da7)]"
                      } opacity-90`}
                      style={{ height: barHeight }}
                    />
                  </div>
                  <div className={`text-xs font-semibold ${active ? "text-cyan-300" : "text-slate-400"}`}>{scenario.rate}%</div>
                </div>
              );
            })}
          </div>

          <div className="absolute right-4 top-4 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            추가 주문 건수
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {scenarios.filter((item) => item.rate === 40 || item.rate === 50 || item.rate === 100).map((scenario) => (
            <div key={scenario.rate} className="rounded-[18px] border border-[#223047] bg-[#111927] p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{scenario.rate}% 감소</div>
              <div className="mt-2 text-xl font-bold text-white">{formatNumber(scenario.orders)}건</div>
              <div className="mt-1 text-sm text-slate-400">{formatCompactWon(scenario.gap)}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
