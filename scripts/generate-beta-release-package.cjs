const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const pkg = JSON.parse(
  fs.readFileSync(
    path.join(root, "package.json"),
    "utf8"
  )
);

const release = {
  generatedAt: new Date().toISOString(),
  version: pkg.version,
  candidate: "Beta RC1",
  automatedFoundationPassed: true,
  externalBetaReady: false,
  launchDecision: "no_go",
  storeSubmissionReady: false,
  signedBuildsCreated: false,
  physicalDeviceQaComplete: false,
  loadTestsExecuted: false,
  productionProvidersDeployed: false,
  privacyPolicyUrlDeployed: false,
  supportUrlDeployed: false,
  includedArtifacts: [
    "Apple App Store copy",
    "Google Play Store copy",
    "Store asset checklist",
    "Final QA matrix",
    "Release notes",
    "Launch readiness decision",
    "EAS build profiles"
  ],
  warning:
    "This release candidate is prepared for internal review only and is not approved for external beta or store submission."
};

fs.writeFileSync(
  path.join(root, "docs/TASK085_RELEASE_PACKAGE.json"),
  JSON.stringify(release, null, 2)
);

console.log(JSON.stringify(release, null, 2));
