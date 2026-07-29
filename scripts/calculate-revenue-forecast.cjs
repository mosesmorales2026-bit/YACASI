const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const monthlyPrice = 9.99;
const annualPrice = 69.99;
const annualShare = 0.7;
const storeFee = 0.15;

const blendedMonthlyPrice =
  monthlyPrice * (1 - annualShare) +
  annualPrice / 12 * annualShare;

const scenarios = [
  {
    label: "1,000 MAU",
    mau: 1000,
    conversion: 0.05
  },
  {
    label: "10,000 MAU",
    mau: 10000,
    conversion: 0.07
  },
  {
    label: "100,000 MAU",
    mau: 100000,
    conversion: 0.08
  }
].map((item) => {
  const paid = item.mau * item.conversion;
  const grossMrr = paid * blendedMonthlyPrice;
  const netMrr = grossMrr * (1 - storeFee);

  return {
    ...item,
    payingSubscribers: paid,
    grossMrr: Number(grossMrr.toFixed(2)),
    netMrrBeforeOperatingCosts: Number(
      netMrr.toFixed(2)
    ),
    grossArr: Number(
      (grossMrr * 12).toFixed(2)
    ),
    netArrBeforeOperatingCosts: Number(
      (netMrr * 12).toFixed(2)
    )
  };
});

const report = {
  currency: "USD",
  generatedAt: new Date().toISOString(),
  blendedMonthlyPrice: Number(
    blendedMonthlyPrice.toFixed(2)
  ),
  scenarios,
  warning:
    "These are scenario projections, not forecasts based on observed YACASI conversion or retention."
};

fs.writeFileSync(
  path.join(root, "docs/TASK080_REVENUE_SCENARIOS.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
