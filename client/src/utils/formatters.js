/**
 * Formats numbers into readable Indian Rupees (Rs / lakh / crore).
 */
export function formatINR(amount, { compact = false } = {}) {
  const num = Number(amount) || 0;
  if (compact) {
    if (num >= 10000000) {
      const cr = (num / 10000000).toFixed(2).replace(/\.00$/, '');
      return `₹${cr} crore`;
    }
    if (num >= 100000) {
      const lakh = (num / 100000).toFixed(1).replace(/\.0$/, '');
      return `₹${lakh} lakh`;
    }
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatPayback(months) {
  if (months === null || months === undefined || Number.isNaN(months)) {
    return 'Needs loss estimate';
  }
  if (months < 1) return 'Under 1 month';
  if (months < 12) return `~${months} months`;
  const years = (months / 12).toFixed(1).replace(/\.0$/, '');
  return `~${years} yrs`;
}

export function formatControlLabel(value) {
  const pct = Math.round((Number(value) || 0) * 100);
  if (pct === 0) return 'None (0%)';
  if (pct <= 35) return `Partial (${pct}%)`;
  if (pct <= 55) return `Vendor Target (${pct}%)`;
  return `Strong (${pct}%)`;
}
