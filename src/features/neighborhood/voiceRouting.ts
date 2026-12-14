export type VoiceRoute = { language: string; onDevice: boolean };

const localeKey = (value: string) => value.replace(/_/g, "-").toLowerCase();

export function voiceRoute(target: string, installedLocales: readonly string[] = []): VoiceRoute {
  const key = localeKey(target);
  const exact = installedLocales.find(locale => localeKey(locale) === key);
  // Keep the requested dialect rather than silently choosing a different dialect.
  return exact ? { language: target, onDevice: true } : { language: target, onDevice: false };
}

export async function resolveVoiceRoute(
  target: string,
  androidOnDevice: boolean,
  getInstalled: () => Promise<readonly string[]>,
  timeoutMs = 1200,
): Promise<VoiceRoute> {
  if (!androidOnDevice) return voiceRoute(target);
  let deadline: ReturnType<typeof setTimeout> | undefined;
  try {
    const installed = await Promise.race([
      Promise.resolve().then(getInstalled),
      new Promise<readonly string[]>(resolve => { deadline = setTimeout(() => resolve([]), timeoutMs); }),
    ]);
    return voiceRoute(target, installed);
  } catch {
    return voiceRoute(target);
  } finally {
    clearTimeout(deadline);
  }
}

export function shouldStopVoiceOnAppState(state: string, awaitingPermission: boolean): boolean {
  // iOS may briefly go inactive for its own permission sheet. A real background
  // transition always cancels, as does inactive while actually listening.
  return state !== "active" && !(state === "inactive" && awaitingPermission);
}
