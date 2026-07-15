// ============================================================================
//  Roulette data & helpers (European single-zero)
// ============================================================================

export type SlotColor = 'green' | 'red' | 'black';

// Các số ĐỎ trong roulette châu Âu (trong design được tô màu teal)
export const RED_NUMBERS = new Set([
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
]);

export const colorOf = (n: number): SlotColor =>
  n === 0 ? 'green' : RED_NUMBERS.has(n) ? 'red' : 'black';

// Thứ tự các ô trên vòng quay roulette châu Âu (single-zero) - 37 ô
export const WHEEL_ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24,
  16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];

// Ba hàng số trên bàn cược (giống layout design)
export const ROW_TOP = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36];
export const ROW_MID = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35];
export const ROW_BOT = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34];

// ----------------------------------------------------------------------------
//  Chip value (2 hàng như trong design)
// ----------------------------------------------------------------------------
export interface ChipDef {
  id: string;
  label: string;
  value: number;
  color: string;
}

export const CHIPS: ChipDef[] = [
  { id: 'c1', label: '1k', value: 1_000, color: '#7c3aed' },
  { id: 'c2', label: '5k', value: 5_000, color: '#2563eb' },
  { id: 'c3', label: '10k', value: 10_000, color: '#16a34a' },
  { id: 'c4', label: '50k', value: 50_000, color: '#dc2626' },
  { id: 'c5', label: '100k', value: 100_000, color: '#db2777' },
  { id: 'c6', label: '1k', value: 1_000, color: '#0ea5e9' },
  { id: 'c7', label: '5k', value: 5_000, color: '#e11d48' },
  { id: 'c8', label: '10k', value: 10_000, color: '#ea580c' },
  { id: 'c9', label: '50k', value: 50_000, color: '#1d4ed8' },
  { id: 'c10', label: '100k', value: 100_000, color: '#84cc16' },
];

// ----------------------------------------------------------------------------
//  Các ô cược "outside" + hàm kiểm tra 1 số có thắng ô đó không
// ----------------------------------------------------------------------------
export interface OutsideBet {
  id: string;
  covers: (n: number) => boolean;
}

export const OUTSIDE: OutsideBet[] = [
  { id: '2to1-top', covers: (n) => n >= 1 && n % 3 === 0 },
  { id: '2to1-mid', covers: (n) => n >= 1 && n % 3 === 2 },
  { id: '2to1-bot', covers: (n) => n >= 1 && n % 3 === 1 },
  { id: '1-12', covers: (n) => n >= 1 && n <= 12 },
  { id: '13-24', covers: (n) => n >= 13 && n <= 24 },
  { id: '25-36', covers: (n) => n >= 25 && n <= 36 },
  { id: '1-18', covers: (n) => n >= 1 && n <= 18 },
  { id: '19-36', covers: (n) => n >= 19 && n <= 36 },
  { id: 'even', covers: (n) => n >= 1 && n % 2 === 0 },
  { id: 'odd', covers: (n) => n >= 1 && n % 2 === 1 },
  { id: 'red', covers: (n) => RED_NUMBERS.has(n) },
  { id: 'black', covers: (n) => n >= 1 && !RED_NUMBERS.has(n) },
];

// Ô cược `cellId` có bao phủ số `n` không (dùng để active ô thắng)
export const cellCovers = (cellId: string, n: number): boolean => {
  if (cellId.startsWith('n')) return Number(cellId.slice(1)) === n;
  const o = OUTSIDE.find((x) => x.id === cellId);
  return o ? o.covers(n) : false;
};

// ----------------------------------------------------------------------------
//  Format số
// ----------------------------------------------------------------------------
const trim = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

export const formatShort = (v: number): string => {
  if (v >= 1_000_000_000) return trim(v / 1_000_000_000) + 'B';
  if (v >= 1_000_000) return trim(v / 1_000_000) + 'M';
  if (v >= 1_000) return trim(v / 1_000) + 'k';
  return String(v);
};

// Ngăn cách hàng nghìn bằng dấu chấm (999.500.000)
export const formatDots = (v: number): string => v.toLocaleString('de-DE');
