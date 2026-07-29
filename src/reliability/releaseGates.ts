import {
  ReleaseGate,
} from "../domain/reliability";

export const alphaReleaseGates:
  ReleaseGate[] = [
    {
      id: "RG-001",
      name: "Production authentication deployed",
      status: "blocked",
      owner: "Engineering",
      blocking: true,
    },
    {
      id: "RG-002",
      name: "Production progress persistence verified",
      status: "blocked",
      owner: "Engineering",
      blocking: true,
    },
    {
      id: "RG-003",
      name: "Subscription sandbox end-to-end test",
      status: "blocked",
      owner: "Engineering",
      blocking: true,
    },
    {
      id: "RG-004",
      name: "AI and speech usage limits enforced",
      status: "blocked",
      owner: "Engineering",
      blocking: true,
    },
    {
      id: "RG-005",
      name: "iOS physical-device QA",
      status: "not_run",
      owner: "QA",
      blocking: true,
    },
    {
      id: "RG-006",
      name: "Android physical-device QA",
      status: "not_run",
      owner: "QA",
      blocking: true,
    },
    {
      id: "RG-007",
      name: "Accessibility critical-path QA",
      status: "not_run",
      owner: "QA",
      blocking: true,
    },
    {
      id: "RG-008",
      name: "Load test completed",
      status: "not_run",
      owner: "Engineering",
      blocking: true,
    },
    {
      id: "RG-009",
      name: "Privacy and deletion flow verified",
      status: "not_run",
      owner: "Product",
      blocking: true,
    },
    {
      id: "RG-010",
      name: "Incident response contacts confirmed",
      status: "not_run",
      owner: "Operations",
      blocking: true,
    },
  ];

export function isReleaseBlocked(
  gates: ReleaseGate[]
): boolean {
  return gates.some(
    (gate) =>
      gate.blocking &&
      gate.status !== "pass"
  );
}
