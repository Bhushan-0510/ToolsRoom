export function formatNumber(n, maxDecimals = 6) {
  if (!Number.isFinite(n)) return "—";
  const rounded = Number(n.toFixed(maxDecimals));
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: maxDecimals }).format(rounded);
}

export function calculatePercentage({ mode, a, b, adjustOp = "add" }) {
  const rawA = typeof a === "string" ? a.trim() : String(a ?? "");
  const rawB = typeof b === "string" ? b.trim() : String(b ?? "");

  if (rawA === "" || rawB === "") {
    return { ok: false, error: "Enter both values to calculate." };
  }

  const numA = Number(rawA);
  const numB = Number(rawB);
  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    return { ok: false, error: "Both inputs must be valid numbers." };
  }

  if (mode === "percent-of") {
    const value = (numA / 100) * numB;
    return {
      ok: true,
      value,
      formatted: formatNumber(value),
      formula: `(${formatNumber(numA)} / 100) × ${formatNumber(numB)} = ${formatNumber(value)}`,
    };
  }

  if (mode === "what-percent") {
    if (numB === 0) {
      return { ok: false, error: "Cannot divide by zero when the base value is 0." };
    }
    const value = (numA / numB) * 100;
    return {
      ok: true,
      value,
      formatted: `${formatNumber(value)}%`,
      formula: `(${formatNumber(numA)} / ${formatNumber(numB)}) × 100 = ${formatNumber(value)}%`,
    };
  }

  if (mode === "percent-change") {
    if (numA === 0) {
      return { ok: false, error: "Percentage change is undefined when the starting value is 0." };
    }
    const value = ((numB - numA) / Math.abs(numA)) * 100;
    const sign = value > 0 ? "+" : "";
    return {
      ok: true,
      value,
      formatted: `${sign}${formatNumber(value)}%`,
      formula: `((${formatNumber(numB)} − ${formatNumber(numA)}) / |${formatNumber(numA)}|) × 100 = ${sign}${formatNumber(value)}%`,
    };
  }

  if (mode === "adjust") {
    const delta = (numA * numB) / 100;
    const value = adjustOp === "subtract" ? numA - delta : numA + delta;
    const opSymbol = adjustOp === "subtract" ? "−" : "+";
    return {
      ok: true,
      value,
      delta,
      formatted: formatNumber(value),
      formula: `${formatNumber(numA)} ${opSymbol} (${formatNumber(numB)}% of ${formatNumber(numA)}) = ${formatNumber(value)}`,
    };
  }

  return { ok: false, error: "Unsupported calculation mode." };
}
