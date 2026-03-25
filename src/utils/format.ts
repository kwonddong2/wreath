export function formatNumber(value: number, maximumFractionDigits = 0) {
  return new Intl.NumberFormat("ko-KR", {
    maximumFractionDigits,
  }).format(value);
}

export function formatCurrency(value: number) {
  return `${formatNumber(Math.round(value))}원`;
}

export function formatCompactWon(value: number) {
  if (Math.abs(value) < 10000) return formatCurrency(value);
  const man = value / 10000;
  return `${formatNumber(man, man >= 100 ? 0 : 1)}만원`;
}

export function formatPercent(value: number, digits = 1) {
  return `${formatNumber(value, digits)}%`;
}
