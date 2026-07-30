/** Jest config for pure-logic unit tests (Node environment, no React Native
 * rendering). Screens/hooks that require the RN runtime are out of scope for
 * this suite; see docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md for what is and
 * isn't covered.
 */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["<rootDir>/src/**/__tests__/**/*.test.ts"],
  moduleFileExtensions: ["ts", "tsx", "js", "json"],
};
