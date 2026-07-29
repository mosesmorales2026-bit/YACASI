import {
  StoreSubmissionAsset,
} from "../domain/releaseCandidate";

export const submissionAssets:
  StoreSubmissionAsset[] = [
    {
      id: "APPLE-001",
      platform: "apple_app_store",
      name: "App Store description",
      status: "ready",
      owner: "Product",
      evidence:
        "src/release/storeMetadata.ts",
    },
    {
      id: "APPLE-002",
      platform: "apple_app_store",
      name: "Privacy policy URL",
      status: "blocked",
      owner: "Legal/Product",
      blocker:
        "Production privacy-policy URL is not deployed.",
    },
    {
      id: "APPLE-003",
      platform: "apple_app_store",
      name: "Support URL",
      status: "blocked",
      owner: "Operations",
      blocker:
        "Production support URL is not deployed.",
    },
    {
      id: "APPLE-004",
      platform: "apple_app_store",
      name: "App screenshots",
      status: "not_started",
      owner: "Design",
      blocker:
        "Final physical-device screenshots have not been captured.",
    },
    {
      id: "APPLE-005",
      platform: "apple_app_store",
      name: "App privacy questionnaire",
      status: "blocked",
      owner: "Product/Engineering",
      blocker:
        "Final production SDK and data-flow inventory is not complete.",
    },
    {
      id: "APPLE-006",
      platform: "apple_app_store",
      name: "Review account",
      status: "blocked",
      owner: "Engineering",
      blocker:
        "Production authentication environment is not deployed.",
    },
    {
      id: "PLAY-001",
      platform: "google_play",
      name: "Store listing copy",
      status: "ready",
      owner: "Product",
      evidence:
        "src/release/storeMetadata.ts",
    },
    {
      id: "PLAY-002",
      platform: "google_play",
      name: "Data safety form",
      status: "blocked",
      owner: "Product/Engineering",
      blocker:
        "Final production data collection and SDK inventory is not complete.",
    },
    {
      id: "PLAY-003",
      platform: "google_play",
      name: "Privacy policy URL",
      status: "blocked",
      owner: "Legal/Product",
      blocker:
        "Production privacy-policy URL is not deployed.",
    },
    {
      id: "PLAY-004",
      platform: "google_play",
      name: "Feature graphic and screenshots",
      status: "not_started",
      owner: "Design",
      blocker:
        "Final physical-device assets have not been captured.",
    },
    {
      id: "PLAY-005",
      platform: "google_play",
      name: "App access instructions",
      status: "blocked",
      owner: "Engineering",
      blocker:
        "Production review account and environment are not available.",
    },
    {
      id: "PLAY-006",
      platform: "google_play",
      name: "Content rating questionnaire",
      status: "not_started",
      owner: "Product",
    },
  ];
