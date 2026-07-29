export const storeProducts = {
  entitlement: "yacasi_pro",
  offering: "default",
  products: [
    {
      internalId: "pro_monthly",
      appleProductId: "com.yacasi.app.pro.monthly",
      googleProductId: "yacasi_pro_monthly",
      interval: "monthly",
      displayPriceUsd: 9.99,
      trialDays: 0,
    },
    {
      internalId: "pro_annual",
      appleProductId: "com.yacasi.app.pro.annual",
      googleProductId: "yacasi_pro_annual",
      interval: "annual",
      displayPriceUsd: 69.99,
      trialDays: 7,
    },
  ],
} as const;
