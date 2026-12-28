import assert from "node:assert/strict";
import { cellStart, fromDayNumber, isLeap } from "./weeks.ts";

const start = { y: 2024, m: 2, d: 29 };
const dateAt = (i) => fromDayNumber(cellStart(start, i));
assert.deepEqual(dateAt(1), { y: 2024, m: 3, d: 7 });
assert.deepEqual(dateAt(52), { y: 2025, m: 2, d: 28 });
assert.deepEqual(dateAt(208), { y: 2028, m: 2, d: 29 });
assert.equal(isLeap(1900), false);
assert.equal(isLeap(2000), true);

for (const year of [2023, 2024]) {
  const first = { y: year, m: 1, d: 1 };
  const days = cellStart(first, 52) - cellStart(first, 51);
  assert.equal(days, year === 2023 ? 8 : 9);
}
for (const i of [-1, 0.5]) assert.throws(() => dateAt(i), RangeError);
assert.throws(() => cellStart({ y: 99, m: 1, d: 1 }, 0), RangeError);
assert.throws(() => cellStart({ ...start, d: 30 }, 0), RangeError);
assert.throws(() => cellStart({ y: 9999, m: 12, d: 31 }, 1), RangeError);
console.log(dateAt(52), dateAt(208));
