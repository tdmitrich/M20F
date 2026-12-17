const performanceTable105 = [
  { RPM: 2700, MP: 21, BHP: 77.0, GPH: 14.2, KTS: 152 },
  { RPM: 2700, MP: 20, BHP: 72.3, GPH: 10.5, KTS: 148 },
  { RPM: 2700, MP: 19, BHP: 67.6, GPH: 10.0, KTS: 143 },
  { RPM: 2700, MP: 18, BHP: 62.9, GPH: 9.4, KTS: 139 },
  { RPM: 2600, MP: 21, BHP: 73.6, GPH: 10.7, KTS: 149 },
  { RPM: 2600, MP: 20, BHP: 69.1, GPH: 10.1, KTS: 145 },
  { RPM: 2600, MP: 19, BHP: 64.5, GPH: 9.6, KTS: 141 },
  { RPM: 2600, MP: 18, BHP: 60.0, GPH: 9.0, KTS: 136 },
  { RPM: 2500, MP: 21, BHP: 70.1, GPH: 10.3, KTS: 146 },
  { RPM: 2500, MP: 20, BHP: 65.8, GPH: 9.7, KTS: 142 },
  { RPM: 2500, MP: 19, BHP: 61.5, GPH: 9.2, KTS: 137 },
  { RPM: 2500, MP: 18, BHP: 57.2, GPH: 8.7, KTS: 132 },
  { RPM: 2400, MP: 21, BHP: 66.7, GPH: 9.9, KTS: 143 },
  { RPM: 2400, MP: 20, BHP: 62.6, GPH: 9.3, KTS: 138 },
  { RPM: 2400, MP: 19, BHP: 58.5, GPH: 8.8, KTS: 134 },
  { RPM: 2400, MP: 18, BHP: 54.4, GPH: 8.3, KTS: 129 },
  { RPM: 2350, MP: 21, BHP: 65.0, GPH: 9.6, KTS: 141 },
  { RPM: 2350, MP: 20, BHP: 61.0, GPH: 9.1, KTS: 137 },
  { RPM: 2350, MP: 19, BHP: 57.0, GPH: 8.7, KTS: 132 },
  { RPM: 2350, MP: 18, BHP: 53.0, GPH: 8.2, KTS: 126 },
  { RPM: 1950, MP: 19, BHP: 45.1, GPH: 7.2, KTS: 113 },
];

const performanceTable75 = [
  { RPM: 2700, MP: 23, BHP: 83.6, GPH: 15.4, KTS: 154 },
  { RPM: 2700, MP: 22, BHP: 79, GPH: 14.6, KTS: 150 },
  { RPM: 2700, MP: 21, BHP: 74.3, GPH: 10.8, KTS: 146 },
  { RPM: 2700, MP: 20, BHP: 69.7, GPH: 10.2, KTS: 143 },
  { RPM: 2600, MP: 23, BHP: 79.9, GPH: 14.7, KTS: 150 },
  { RPM: 2600, MP: 22, BHP: 75.5, GPH: 10.9, KTS: 147 },
  { RPM: 2600, MP: 21, BHP: 71, GPH: 10.4, KTS: 143 },
  { RPM: 2600, MP: 20, BHP: 66.5, GPH: 9.8, KTS: 139 },
  { RPM: 2500, MP: 23, BHP: 76.2, GPH: 14, KTS: 148 },
  { RPM: 2500, MP: 22, BHP: 72, GPH: 10.5, KTS: 144 },
  { RPM: 2500, MP: 21, BHP: 67.7, GPH: 10, KTS: 141 },
  { RPM: 2500, MP: 20, BHP: 63.5, GPH: 9.4, KTS: 137 },
  { RPM: 2400, MP: 23, BHP: 72.6, GPH: 10.6, KTS: 145 },
  { RPM: 2400, MP: 22, BHP: 68.5, GPH: 10.1, KTS: 142 },
  { RPM: 2400, MP: 21, BHP: 64.4, GPH: 9.6, KTS: 137 },
  { RPM: 2400, MP: 20, BHP: 60.4, GPH: 9.1, KTS: 133 },
  { RPM: 2350, MP: 23, BHP: 70.8, GPH: 10.4, KTS: 143 },
  { RPM: 2350, MP: 22, BHP: 66.8, GPH: 9.9, KTS: 140 },
  { RPM: 2350, MP: 21, BHP: 62.8, GPH: 9.4, KTS: 136 },
  { RPM: 2350, MP: 20, BHP: 58.8, GPH: 8.9, KTS: 131 },
  { RPM: 1950, MP: 19.2, BHP: 44, GPH: 7, KTS: 110 },
];

// Helper: Standard 1D linear interpolation
function lerp(v0, v1, t) {
  return v0 + t * (v1 - v0);
}

// Helper: Find bounding values [lower, upper] in a sorted array
function getBounds(sortedValues, target) {
  if (target <= sortedValues[0]) return [sortedValues[0], sortedValues[0]];
  if (target >= sortedValues[sortedValues.length - 1]) {
    const last = sortedValues[sortedValues.length - 1];
    return [last, last];
  }
  for (let i = 0; i < sortedValues.length - 1; i++) {
    if (target >= sortedValues[i] && target <= sortedValues[i + 1]) {
      return [sortedValues[i], sortedValues[i + 1]];
    }
  }
}

// Helper: Interpolate along MP for a single fixed RPM slice
function interpolateAtRpm(table, rpm, targetMp) {
  const rows = table.filter((r) => r.RPM === rpm).sort((a, b) => a.MP - b.MP);
  const mps = rows.map((r) => r.MP);
  const [mpLow, mpHigh] = getBounds(mps, targetMp);

  const rLow = rows.find((r) => r.MP === mpLow);
  const rHigh = rows.find((r) => r.MP === mpHigh);

  const t = mpHigh === mpLow ? 0 : (targetMp - mpLow) / (mpHigh - mpLow);

  return {
    BHP: lerp(rLow["BHP"], rHigh["BHP"], t),
    GPH: lerp(rLow["GPH"], rHigh["GPH"], t),
    KTS: lerp(rLow["KTS"], rHigh["KTS"], t),
  };
}

// Main function: Bilinear interpolation across RPM and MP
function interpolatePerformance(table, targetRpm, targetMp) {
  const rpms = [...new Set(table.map((r) => r.RPM))].sort((a, b) => a - b);
  const [rpmLow, rpmHigh] = getBounds(rpms, targetRpm);

  // Interpolate MP at both bounding RPMs first
  const lowRpmResult = interpolateAtRpm(table, rpmLow, targetMp);
  const highRpmResult = interpolateAtRpm(table, rpmHigh, targetMp);

  // Interpolate between the two RPM results
  const t = rpmHigh === rpmLow ? 0 : (targetRpm - rpmLow) / (rpmHigh - rpmLow);

  return {
    RPM: targetRpm,
    MP: targetMp,
    BHP: Number(lerp(lowRpmResult["BHP"], highRpmResult["BHP"], t).toFixed(1)),
    GPH: Number(lerp(lowRpmResult["GPH"], highRpmResult["GPH"], t).toFixed(1)),
    KTS: Number(lerp(lowRpmResult["KTS"], highRpmResult["KTS"], t).toFixed(1)),
  };
}
/*
// --- Example Usage ---
// Midpoint between 2400 & 2500 RPM, and 19 & 20 MP
console.log(interpolatePerformance(performanceTable105, 2450, 19.5));
// Output: { RPM: 2450, MP: 19.5, 'BHP': 62.1, GPH: 9.3, KTS: 137.8 }

// Exact match check
console.log(interpolatePerformance(performanceTable105, 2600, 20));
// Output: { RPM: 2600, MP: 20, 'BHP': 69.1, GPH: 10.1, KTS: 145 }
*/
// --- Read Command-Line Arguments ---
// process.argv[0] is node, process.argv[1] is the script path
/*
const targetAlt = parseFloat(process.argv[2]);
const targetRpm = parseFloat(process.argv[3]);
const targetMp = parseFloat(process.argv[4]);

if (isNaN(targetRpm) || isNaN(targetMp)) {
  console.error("Usage: node interpolate.js <RPM> <MP>");
  console.error("Example: node interpolate.js 2450 19.5");
  process.exit(1);
}
*/
/*
const result = interpolatePerformance(performanceTable105, targetRpm, targetMp);
console.log("10,500 DA: ", result);
const result1 = interpolatePerformance(performanceTable75, targetRpm, targetMp);
console.log("7,500 DA:", result1);
*/
function getResults(targetAlt, targetRpm, targetMp) {
  r105 = interpolatePerformance(performanceTable105, targetRpm, targetMp);
  console.log("10,500 DA: ", r105);
  r75 = interpolatePerformance(performanceTable75, targetRpm, targetMp);
  console.log("7,500 DA: ", r75);

  if (targetAlt < 7500) alt = 7500;
  if (targetAlt > 10500) alt = 10500;

  x = 10500 - 7500;
  y = (targetAlt - 7500) / 7500;

  xBHP = r105.BHP - r75.BHP;
  yBHP = r75.BHP + xBHP * y;

  xGPH = r105.GPH - r75.GPH;
  yGPH = r75.GPH + xGPH * y;

  xKTS = r105.KTS - r75.KTS;
  yKTS = r75.KTS + xKTS * y;

  return {
    alt: targetAlt,
    RPM: r105.RPM,
    MP: r105.MP,
    BHP: Number(yBHP.toFixed(1)),
    GPH: Number(yGPH.toFixed(1)),
    KTS: Number(yKTS.toFixed(1)),
  };
}
//const r = getResults(targetAlt, targetRpm, targetMp);
//console.log("Result: ", r);
