export function formatNumber(value: number, decimals = 0) {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatRupees(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function pad(n: number, size = 2) {
  return String(n).padStart(size, "0");
}
