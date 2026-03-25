import { INPUT_META } from "../constants";
import type { Inputs } from "../types";
import { formatNumber } from "../utils/format";
import { Card } from "./Card";

type InputPanelProps = {
  inputs: Inputs;
  onChange: <K extends keyof Inputs>(key: K, value: number) => void;
  onReset: () => void;
};

export function InputPanel({ inputs, onChange, onReset }: InputPanelProps) {
  return (
    <Card
      title="가정값 조정"
      subtitle="원본 기준 615건 / 콜 127건 / 콜비 2,675만원은 고정하고, 현재 대시보드 계산에 필요한 값만 조정합니다."
      action={
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-[#263249] bg-[#0d1523] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
        >
          기본값으로 되돌리기
        </button>
      }
    >
      <div className="mb-4 rounded-[20px] border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm leading-7 text-slate-300">
        현재는 <span className="font-semibold text-white">6/30 예상 출동</span>을 기준으로 예상 콜 건수와 예상 콜 비용이 자동 계산됩니다.
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {INPUT_META.map((item) => (
          <label key={item.key} className="block rounded-[20px] border border-[#263249] bg-[#0d1523] p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-slate-200">{item.label}</span>
              <span className="text-xs text-slate-500">{item.suffix}</span>
            </div>
            <input
              className="mt-3 w-full rounded-2xl border border-[#2c3a54] bg-[#111b2c] px-4 py-3 text-lg font-semibold text-white outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10"
              type="number"
              step={item.step}
              min={item.min}
              max={item.max}
              value={inputs[item.key]}
              onChange={(event) => onChange(item.key, Number(event.target.value))}
            />
            <div className="mt-2 text-xs leading-6 text-slate-500">
              {item.help} · 현재 {formatNumber(inputs[item.key], item.step < 1 ? 1 : 0)}
              {item.suffix}
            </div>
          </label>
        ))}
      </div>
    </Card>
  );
}
