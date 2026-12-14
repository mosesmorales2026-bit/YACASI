import { resolveVoiceRoute, shouldStopVoiceOnAppState, voiceRoute } from "../voiceRouting";

describe("conversation voice routing", () => {
  it("does not use English offline assets for the Spanish mission", () => {
    expect(voiceRoute("es-MX", ["en-US", "es-ES"])).toEqual({ language: "es-MX", onDevice: false });
  });
  it("normalizes native separators and case before checking an exact offline model", () => {
    expect(voiceRoute("es-MX", ["es_mx"])).toEqual({ language: "es-MX", onDevice: true });
    expect(voiceRoute("en-US", ["en-US", "es-MX"])).toEqual({ language: "en-US", onDevice: true });
  });
  it("does not consult an Android model list when native offline cannot be verified", async () => {
    const list = jest.fn();
    await expect(resolveVoiceRoute("es-MX", false, list)).resolves.toEqual({ language: "es-MX", onDevice: false });
    expect(list).not.toHaveBeenCalled();
  });
  it("keeps the mission locale even when the device's model lookup fails", async () => {
    await expect(resolveVoiceRoute("en-US", true, async () => { throw new Error("service"); }))
      .resolves.toEqual({ language: "en-US", onDevice: false });
  });
  it("allows a same-language platform fallback when model lookup hangs", async () => {
    await expect(resolveVoiceRoute("es-MX", true, () => new Promise(() => {}), 1))
      .resolves.toEqual({ language: "es-MX", onDevice: false });
  });
  it("waits through the system permission sheet but cancels in the background or if interrupted while listening", () => {
    expect(shouldStopVoiceOnAppState("inactive", true)).toBe(false);
    expect(shouldStopVoiceOnAppState("background", true)).toBe(true);
    expect(shouldStopVoiceOnAppState("inactive", false)).toBe(true);
    expect(shouldStopVoiceOnAppState("active", false)).toBe(false);
  });
});
