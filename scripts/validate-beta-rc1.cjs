const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/releaseCandidate.ts",
  "src/release/storeMetadata.ts",
  "src/release/submissionAssets.ts",
  "src/release/finalQaMatrix.ts",
  "src/release/launchDecision.ts",
  "app/release/readiness.tsx",
  "eas.json",
  "store/apple/APP_STORE_COPY.md",
  "store/google/PLAY_STORE_COPY.md",
  "store/STORE_ASSET_CHECKLIST.md",
  "store/RELEASE_NOTES_BETA_RC1.md",
  "docs/TASK085_FINAL_QA_MATRIX.json",
  "docs/TASK085_FINAL_QA_MATRIX.csv",
  "docs/TASK085_RELEASE_PACKAGE.json",
  "docs/TASK085_LAUNCH_READINESS_DECISION.md"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const pkg = JSON.parse(
  fs.readFileSync(
    path.join(root, "package.json"),
    "utf8"
  )
);
const release = JSON.parse(
  fs.readFileSync(
    path.join(
      root,
      "docs/TASK085_RELEASE_PACKAGE.json"
    ),
    "utf8"
  )
);
const qa = JSON.parse(
  fs.readFileSync(
    path.join(
      root,
      "docs/TASK085_FINAL_QA_MATRIX.json"
    ),
    "utf8"
  )
);
const assets = fs.readFileSync(
  path.join(
    root,
    "src/release/submissionAssets.ts"
  ),
  "utf8"
);
const decision = fs.readFileSync(
  path.join(
    root,
    "src/release/launchDecision.ts"
  ),
  "utf8"
);

if (pkg.version !== "1.0.0-beta.1") {
  errors.push("Beta RC1 version is incorrect");
}
if (release.launchDecision !== "no_go") {
  errors.push(
    "Launch decision must remain no-go"
  );
}
if (release.externalBetaReady !== false) {
  errors.push(
    "External beta readiness must be false"
  );
}
if (release.storeSubmissionReady !== false) {
  errors.push(
    "Store submission readiness must be false"
  );
}
if (qa.criticalOpen <= 0) {
  errors.push(
    "Critical open QA items are not represented"
  );
}
if (!assets.includes(
  "Privacy policy URL"
)) {
  errors.push(
    "Privacy policy submission asset missing"
  );
}
if (!assets.includes(
  "App screenshots"
)) {
  errors.push(
    "Apple screenshot asset missing"
  );
}
if (!assets.includes(
  "Feature graphic and screenshots"
)) {
  errors.push(
    "Google Play visual assets missing"
  );
}
if (!decision.includes('"no_go"')) {
  errors.push(
    "No-go launch decision logic missing"
  );
}

const validation = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  qaEntryCount: qa.total,
  criticalOpenQaCount: qa.criticalOpen,
  storeAssetRecordCount: 12,
  betaVersion: pkg.version,
  launchDecision: release.launchDecision,
  externalBetaReady:
    release.externalBetaReady,
  storeSubmissionReady:
    release.storeSubmissionReady,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK085_BETA_RC1_VALIDATION.json"
  ),
  JSON.stringify(validation, null, 2)
);

console.log(JSON.stringify(validation, null, 2));
if (errors.length) process.exit(1);
