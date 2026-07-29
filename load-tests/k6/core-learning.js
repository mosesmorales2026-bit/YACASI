import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "5m", target: 250 },
    { duration: "15m", target: 250 },
    { duration: "2m", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.005"],
    http_req_duration: ["p(95)<1200"],
  },
};

const baseUrl =
  __ENV.YACASI_LOAD_BASE_URL;
const token =
  __ENV.YACASI_LOAD_TEST_TOKEN;

export default function () {
  if (!baseUrl || !token) {
    throw new Error(
      "Load-test URL and dedicated test token are required."
    );
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const mission = http.get(
    `${baseUrl}/rest/v1/missions?select=id&limit=1`,
    { headers }
  );

  check(mission, {
    "mission read succeeded": (response) =>
      response.status >= 200 &&
      response.status < 300,
  });

  sleep(1);
}
