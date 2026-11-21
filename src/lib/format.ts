export type ValueFormat = 'number' | 'currency' | 'compact-currency' | 'percent' | 'compact';

/**
 * Format a value for axes, tooltips and tables.
 * `percent` expects values already in percent units (12.5 => "12.5%").
 */
export function formatValue(
  v: number | null | undefined,
  format: ValueFormat = 'number',
  opts: { currency?: string; decimals?: number } = {},
): string {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  const { currency = 'USD', decimals } = opts;
  switch (format) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: decimals ?? 0,
        minimumFractionDigits: decimals ?? 0,
      }).format(v);
    case 'compact-currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        notation: 'compact',
        maximumFractionDigits: decimals ?? 1,
      }).format(v);
    case 'percent':
      return `${v.toFixed(decimals ?? 1)}%`;
    case 'compact':
      return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: decimals ?? 1 }).format(v);
    default:
      return new Intl.NumberFormat('en-US', { maximumFractionDigits: decimals ?? 2 }).format(v);
  }
}
