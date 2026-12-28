export const WEEKS_PER_ROW = 52;
const DAY = 86_400_000;

export type YMD = { y: number; m: number; d: number };

export function isLeap(y: number) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

export function dayNumber({ y, m, d }: YMD) {
  if (![y, m, d].every(Number.isInteger) || y < 100 || y > 9999) {
    throw new RangeError("Expected an integer date in years 100 to 9999");
  }
  const n = Date.UTC(y, m - 1, d) / DAY;
  const date = fromDayNumber(n);
  if (date.y !== y || date.m !== m || date.d !== d) {
    throw new RangeError("Invalid calendar date");
  }
  return n;
}

export function fromDayNumber(n: number): YMD {
  if (!Number.isInteger(n)) throw new RangeError("Expected a whole day");
  const date = new Date(n * DAY);
  const year = date.getUTCFullYear();
  if (!(year >= 100 && year <= 9999)) throw new RangeError("Date out of range");
  return { y: year, m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}

export function birthdayIn(birth: YMD, year: number): number {
  dayNumber(birth);
  const d = birth.m === 2 && birth.d === 29 && !isLeap(year) ? 28 : birth.d;
  return dayNumber({ y: year, m: birth.m, d });
}

export function cellStart(birth: YMD, index: number) {
  if (!Number.isSafeInteger(index) || index < 0) {
    throw new RangeError("Expected a non-negative integer index");
  }
  const row = Math.floor(index / WEEKS_PER_ROW);
  const col = index % WEEKS_PER_ROW;
  const first = birthdayIn(birth, birth.y + row);
  const start = first + col * 7;
  if (start > Date.UTC(9999, 11, 31) / DAY) throw new RangeError("Date out of range");
  return start;
}
