const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const inputs = {
  monthlyPrice: 9.99,
  annualPrice: 69.99,
  annualPlanShare: 0.7,
  storeFeeRate: 0.15,
  monthlyChurnRate: 0.06,
  fixedMonthlyCost: 52.25,
  customerAcquisitionCost: 18
};

const scenarios = [
  {
    name: "Controlled Alpha",
    monthlyActiveLearners: 100,
    paidConversionRate: 0.03,
    variableCostPerActiveLearner: 0.153
  },
  {
    name: "Early Product-Market Fit",
    monthlyActiveLearners: 1000,
    paidConversionRate: 0.05,
    variableCostPerActiveLearner: 0.153
  },
  {
    name: "Growth",
    monthlyActiveLearners: 10000,
    paidConversionRate: 0.07,
    variableCostPerActiveLearner: 0.158
  }
];

function calculate(scenario) {
  const payingSubscribers =
    scenario.monthlyActiveLearners *
    scenario.paidConversionRate;

  const blendedMonthlyRevenuePerSubscriber =
    inputs.monthlyPrice *
      (1 - inputs.annualPlanShare) +
    inputs.annualPrice / 12 *
      inputs.annualPlanShare;

  const grossMonthlyRevenue =
    payingSubscribers *
    blendedMonthlyRevenuePerSubscriber;

  const storeFees =
    grossMonthlyRevenue * inputs.storeFeeRate;

  const netRevenue =
    grossMonthlyRevenue - storeFees;

  const variableOperatingCost =
    scenario.monthlyActiveLearners *
    scenario.variableCostPerActiveLearner;

  const contributionProfit =
    netRevenue -
    variableOperatingCost -
    inputs.fixedMonthlyCost;

  const contributionMargin =
    netRevenue > 0
      ? contributionProfit / netRevenue
      : 0;

  const variableCostPerPaidSubscriber =
    scenario.variableCostPerActiveLearner /
    scenario.paidConversionRate;

  const monthlyContributionPerSubscriber =
    blendedMonthlyRevenuePerSubscriber *
      (1 - inputs.storeFeeRate) -
    variableCostPerPaidSubscriber;

  const lifetimeMonths =
    1 / inputs.monthlyChurnRate;

  const ltv =
    Math.max(
      0,
      monthlyContributionPerSubscriber
    ) * lifetimeMonths;

  const breakEvenPaidSubscribers =
    monthlyContributionPerSubscriber > 0
      ? inputs.fixedMonthlyCost /
        monthlyContributionPerSubscriber
      : null;

  return {
    ...scenario,
    payingSubscribers: Number(
      payingSubscribers.toFixed(2)
    ),
    blendedMonthlyRevenuePerSubscriber: Number(
      blendedMonthlyRevenuePerSubscriber.toFixed(2)
    ),
    grossMonthlyRevenue: Number(
      grossMonthlyRevenue.toFixed(2)
    ),
    storeFees: Number(storeFees.toFixed(2)),
    netRevenue: Number(netRevenue.toFixed(2)),
    variableOperatingCost: Number(
      variableOperatingCost.toFixed(2)
    ),
    contributionProfit: Number(
      contributionProfit.toFixed(2)
    ),
    contributionMarginPercent: Number(
      (contributionMargin * 100).toFixed(1)
    ),
    netArpu: Number(
      (
        netRevenue /
        scenario.monthlyActiveLearners
      ).toFixed(2)
    ),
    estimatedLtv: Number(ltv.toFixed(2)),
    ltvToCac: Number(
      (ltv / inputs.customerAcquisitionCost).toFixed(2)
    ),
    cacPaybackMonths:
      monthlyContributionPerSubscriber > 0
        ? Number(
            (
              inputs.customerAcquisitionCost /
              monthlyContributionPerSubscriber
            ).toFixed(2)
          )
        : null,
    breakEvenPaidSubscribers:
      breakEvenPaidSubscribers === null
        ? null
        : Number(
            breakEvenPaidSubscribers.toFixed(1)
          )
  };
}

const results = scenarios.map(calculate);
const report = {
  currency: "USD",
  generatedAt: new Date().toISOString(),
  inputs,
  scenarios: results,
  notes: [
    "Store fee assumes 15%.",
    "Annual price is recognized monthly for planning.",
    "Model excludes taxes, refunds, payment failures, labor, legal, and marketing overhead.",
    "LTV is a directional contribution LTV, not gross revenue LTV."
  ]
};

fs.writeFileSync(
  path.join(root, "docs/TASK080_UNIT_ECONOMICS.json"),
  JSON.stringify(report, null, 2)
);

const headers = Object.keys(results[0]);
const csv = [
  headers.join(","),
  ...results.map((row) =>
    headers.map((key) => row[key]).join(",")
  )
].join("\n");

fs.writeFileSync(
  path.join(root, "docs/TASK080_UNIT_ECONOMICS.csv"),
  csv + "\n"
);

console.log(JSON.stringify(report, null, 2));
