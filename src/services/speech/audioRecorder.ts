import { AudioModule, RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync } from "expo-audio";
import type { AudioRecorder } from "expo-audio";

export interface ActiveRecording {
  recording: AudioRecorder;
  startedAt: number;
}

export async function requestMicrophonePermission(): Promise<boolean> {
  return (await requestRecordingPermissionsAsync()).granted;
}

export async function startRecording(): Promise<ActiveRecording> {
  if (!(await requestMicrophonePermission())) {
    throw new Error("Microphone permission is required.");
  }

  const recording = new AudioModule.AudioRecorder(RecordingPresets.HIGH_QUALITY);
  try {
    await setAudioModeAsync({
      allowsRecording: true,
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      shouldRouteThroughEarpiece: false,
      interruptionMode: "duckOthers",
    });
    await recording.prepareToRecordAsync();
    recording.record();
    return { recording, startedAt: Date.now() };
  } catch (error) {
    recording.release();
    await setAudioModeAsync({ allowsRecording: false }).catch(() => undefined);
    throw error;
  }
}

export async function stopRecording(active: ActiveRecording): Promise<{ uri: string; durationMs: number }> {
  try {
    await active.recording.stop();
    const uri = active.recording.uri;
    if (!uri) throw new Error("The recording could not be saved.");
    return { uri, durationMs: Date.now() - active.startedAt };
  } finally {
    active.recording.release();
    await setAudioModeAsync({ allowsRecording: false }).catch(() => undefined);
  }
}
