import type { Scenario } from "../types";
import { formatCompactWon, formatNumber } from "../utils/format";
import { Card } from "./Card";

type ScenarioTableProps = {
  scenarios: Scenario[];
};

const badgeMap: Record<string, string> = {
  "현실 목표": "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  "핵심 목표": "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
  "도전 목표": "bg-amber-400/10 text-amber-300 border-amber-400/20",
  "확장 목표": "bg-violet-400/10 text-violet-300 border-violet-400/20",
};

export function ScenarioTable({ scenarios }: ScenarioTableProps) {
  return (
    <Card
      title="감소율별 상세 시나리오"
      subtitle="행사 대비 필요 비중은 제거하고, 실제로 팀이 이해해야 하는 추가 주문 건수 중심으로 정리했습니다."
    >
      <div className="overflow-hidden rounded-[24px] border border-[#223047]">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#0d1523] text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">콜비 감소율</th>
                <th className="px-4 py-3 font-medium">메워야 할 금액</th>
                <th className="px-4 py-3 font-medium">필요 화환 수</th>
                <th className="px-4 py-3 font-medium">필요 추가 주문 건수</th>
                <th className="px-4 py-3 font-medium">목표 구분</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2b40] bg-[#111927]">
              {scenarios.map((scenario) => (
                <tr
                  key={scenario.rate}
                  className={`transition hover:bg-[#162136] ${
                    scenario.rate === 40 ? "bg-cyan-400/5" : scenario.rate === 50 ? "bg-emerald-400/5" : ""
                  }`}
                >
                  <td className="px-4 py-3 font-semibold text-slate-100">{scenario.rate}%</td>
                  <td className="px-4 py-3 text-slate-300">{formatCompactWon(scenario.gap)}</td>
                  <td className="px-4 py-3 text-slate-300">{formatNumber(scenario.flowers)}개</td>
                  <td className="px-4 py-3 text-slate-300">{formatNumber(scenario.orders)}건</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${badgeMap[scenario.tier]}`}>
                      {scenario.tier}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  );
}
