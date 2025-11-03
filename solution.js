function solution(D) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const result = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

  // Step 1: Sum values per weekday
  for (const [dateStr, value] of Object.entries(D)) {
    const date = new Date(dateStr);
    const day = days[date.getUTCDay()];
    result[day] += value;
  }

  const orderedDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const values = orderedDays.map(day => result[day]);

  // Step 2: Interpolate missing (0) days *between* known values only
  for (let i = 0; i < values.length; i++) {
    if (values[i] === 0) {
      let start = i;
      let end = i;
      while (end < values.length && values[end] === 0) end++;

      const prev = start - 1 >= 0 ? values[start - 1] : null;
      const next = end < values.length ? values[end] : null;
      const missingCount = end - start;

      if (prev !== null && next !== null) {
        const step = (next - prev) / (missingCount + 1);
        for (let j = 0; j < missingCount; j++) {
          values[start + j] = Math.floor(prev + step * (j + 1));
        }
      }
      // ❌ Remove extrapolation for missing days at start or end

      i = end - 1;
    }
  }

  // Step 3: Build final dictionary
  const finalResult = {};
  for (let i = 0; i < orderedDays.length; i++) {
    finalResult[orderedDays[i]] = values[i];
  }

  return finalResult;
}

module.exports = solution;
