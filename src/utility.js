
function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function evaluateWeek(week) {
  let raidOfTheWeek = 'testing';
  const currentWeek = getWeekNumber(new Date());
  if (week === 4 || week === 8 || week === 12 || week === 16 || week === 20 || week === 24 || week === 28 || week === 32 || week === 36 || week === 40 || week === 44 || week === 48 || week === 52) {
      raidOfTheWeek = 'tfa';
  }
  else if (week === 1 || week === 5 || week === 9 || week === 13 || week === 17 || week === 21 || week === 25 || week === 29 || week === 33 || week === 37 || week === 41 || week === 45 || week === 49) {
      raidOfTheWeek = 'cox';
  }
  else if (week === 2 || week === 6 || week === 10 || week === 14 || week === 18 || week === 22 || week === 26 || week === 30 || week === 34 || week === 38 || week === 42 || week === 46 || week === 50) {
      raidOfTheWeek = 'tob';
  }
  else {
      raidOfTheWeek = 'toa';
  }
  return raidOfTheWeek;
}

export function getRaidOfTheWeek() {
    return evaluateWeek(
        getWeekNumber(new Date())
    )
}

// Build all 52 weeks
// const weeks = Array.from({ length: 52 }, (_, i) => evaluateWeek(i + 1));
// console.log(weeks);