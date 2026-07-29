import { Audio } from "expo-av";

export interface ActiveRecording {
  recording: Audio.Recording;
  startedAt: number;
}

export async function requestMicrophonePermission(): Promise<boolean> {
  const response = await Audio.requestPermissionsAsync();
  return response.granted;
}

export async function startRecording(): Promise<ActiveRecording> {
  const granted = await requestMicrophonePermission();
  if (!granted) {
    throw new Error("Microphone permission is required.");
  }

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: true,
    playsInSilentModeIOS: true,
    staysActiveInBackground: false,
    shouldDuckAndroid: true,
    playThroughEarpieceAndroid: false,
  });

  const recording = new Audio.Recording();
  await recording.prepareToRecordAsync(
    Audio.RecordingOptionsPresets.HIGH_QUALITY
  );
  await recording.startAsync();

  return {
    recording,
    startedAt: Date.now(),
  };
}

export async function stopRecording(
  active: ActiveRecording
): Promise<{
  uri: string;
  durationMs: number;
}> {
  await active.recording.stopAndUnloadAsync();
  const uri = active.recording.getURI();

  if (!uri) {
    throw new Error("The recording could not be saved.");
  }

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
  });

  return {
    uri,
    durationMs: Date.now() - active.startedAt,
  };
}
