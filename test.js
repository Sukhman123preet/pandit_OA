const assert = require('assert');
const solution = require('./solution');

// Test 1: Basic example
const D1 = {
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
};
const expected1 = { Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 };
assert.deepStrictEqual(solution(D1), expected1);
console.log("✅ Test 1 passed");

// Test 2: Missing Thu & Fri
const D2 = {
  '2020-01-01': 6,
  '2020-01-04': 12,
  '2020-01-05': 14,
  '2020-01-06': 2,
  '2020-01-07': 4
};
const expected2 = { Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14 };
assert.deepStrictEqual(solution(D2), expected2);
console.log("✅ Test 2 passed");

// Test 3: Missing only one day (e.g., Fri)
const D3 = {
  '2020-01-01': 10, // Wed
  '2020-01-02': 20, // Thu
  '2020-01-04': 40, // Sat
  '2020-01-05': 50  // Sun
};
const expected3 = { Mon: 0, Tue: 0, Wed: 10, Thu: 20, Fri: 30, Sat: 40, Sun: 50 };
assert.deepStrictEqual(solution(D3), expected3);
console.log("✅ Test 3 passed");

console.log("🎉 All tests passed successfully!");
