import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator, Alert, FlatList, KeyboardAvoidingView, Platform, Pressable,
  SafeAreaView, StyleSheet, Text, TextInput, View,
} from "react-native";
import {
  ConversationMessage, getOpeningMessage, Mission001State, respondToMission001,
} from "../src/services/conversation/mission001";
import { generateCharacterResponse, isRemoteAiConfigured } from "../src/services/ai/router";
import { isRemoteTranscriptionConfigured, transcribeAudio } from "../src/services/ai/transcription";
import {
  speakCharacter,
  stopCharacterVoice,
} from "../src/services/voice/router";
import { getCharacterForLearningLanguage } from "../src/data/characters";
import { languageConfigs } from "../src/data/languageConfig";
import { theme } from "../src/theme/theme";
import { mission001 } from "../src/data/missions/mission001";
import { useAuth } from "../src/providers/AuthProvider";
import { useMissionCompletion } from "../src/hooks/useMissionCompletion";

export default function ConversationScreen() {
  const params = useLocalSearchParams<{
    character?: string; mission?: string; ability?: string; personality?: string;
    goal?: string; native?: string; learning?: string;
  }>();

  const guide = getCharacterForLearningLanguage(params.learning);
  const learningConfig = languageConfigs[
    (params.learning ?? "es") as "en" | "es"
  ];
  const { learner } = useAuth();
  const { finishMission, isSaving, error: saveError } = useMissionCompletion();
  const missionId = `001-${params.learning ?? "es"}`;
  const missionXp = mission001.baseXp + mission001.completionBonusXp;

  const opening = useMemo(() => getOpeningMessage(params.ability), [params.ability]);
  const [messages, setMessages] = useState<ConversationMessage[]>([
    { id: "opening", role: "sofia", text: opening },
  ]);
  const [input, setInput] = useState("");
  const [isReplying, setIsReplying] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [isSofiaSpeaking, setIsSofiaSpeaking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [missionState, setMissionState] = useState<Mission001State>({ step: 0, completed: false });
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder);
  const listRef = useRef<FlatList<ConversationMessage>>(null);
  const aiConfigured = isRemoteAiConfigured();
  const transcriptionConfigured = isRemoteTranscriptionConfigured();
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!missionState.completed || isSaved || isSaving) return;
    void finishMission({ missionId, xpAwarded: missionXp }).then((result) => {
      if (result) setIsSaved(true);
    });
  }, [missionState.completed, isSaved, isSaving, missionId, missionXp]);

  useEffect(() => {
    let cancelled = false;

    async function speakOpening() {
      if (!autoSpeak) return;

      try {
        setIsSofiaSpeaking(true);
        await speakCharacter(opening, {
          language: learningConfig.defaultVoiceLocale,
          rate: params.ability === "beginner" ? 0.82 : 0.92,
        });
      } catch (error) {
        console.warn("Could not speak Sofia opening.", error);
      } finally {
        if (!cancelled) setIsSofiaSpeaking(false);
      }
    }

    void speakOpening();

    return () => {
      cancelled = true;
      void stopCharacterVoice();
    };
  }, [opening]);

  async function speakSofia(text: string, slow = false) {
    try {
      setIsSofiaSpeaking(true);
      await speakCharacter(text, {
        language: learningConfig.defaultVoiceLocale,
        rate: slow ? 0.68 : params.ability === "beginner" ? 0.82 : 0.92,
      });
    } catch (error) {
      console.warn("Could not speak Sofia reply.", error);
    } finally {
      setIsSofiaSpeaking(false);
    }
  }

  async function toggleAutoSpeak() {
    if (isSofiaSpeaking) {
      await stopCharacterVoice();
      setIsSofiaSpeaking(false);
      return;
    }

    setAutoSpeak((current) => !current);
  }

  async function startRecording() {
    try {
      if (isSofiaSpeaking) {
        await stopCharacterVoice();
        setIsSofiaSpeaking(false);
      }

      const permission = await requestRecordingPermissionsAsync();
      if (!permission.granted) {
        Alert.alert("Microphone permission needed", "YACASI needs microphone access so you can practice speaking. You can still type instead.");
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setVoiceNotice("Listening… tap the microphone again when you’re done.");
    } catch (error) {
      console.warn(error);
      setVoiceNotice("Microphone unavailable. You can still type.");
    }
  }

  async function stopRecording() {
    try {
      await recorder.stop();
      const uri = recorder.uri;
      if (!uri) return setVoiceNotice("No recording was captured.");
      if (!transcriptionConfigured) {
        return setVoiceNotice("Recording captured. Configure backend transcription to turn speech into text; typing still works.");
      }
      setIsTranscribing(true);
      setVoiceNotice("Turning your speech into text…");
      const result = await transcribeAudio(uri);
      setInput(result.text);
      setVoiceNotice("Transcript ready. Review it, then send.");
    } catch (error) {
      console.warn(error);
      setVoiceNotice("I couldn’t transcribe that. Try again or type your response.");
    } finally {
      setIsTranscribing(false);
      await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => undefined);
    }
  }

  async function toggleRecording() {
    if (isReplying || isTranscribing || missionState.completed) return;
    recorderState.isRecording ? await stopRecording() : await startRecording();
  }

  async function submit() {
    const text = input.trim();
    if (!text || isReplying || isTranscribing || missionState.completed) return;
    const learner: ConversationMessage = { id: `learner-${Date.now()}`, role: "learner", text };
    const local = respondToMission001(text, missionState);
    setMessages((m) => [...m, learner]);
    setMissionState(local.nextState);
    setInput("");
    setVoiceNotice(null);
    setIsReplying(true);

    let reply = local.reply;
    if (aiConfigured) {
      try {
        const remote = await generateCharacterResponse({
          capability: "generateCharacterResponse",
          characterId: "sofia",
          userMessage: text,
          conversation: messages.map((m) => ({ role: m.role === "learner" ? "learner" : "sofia", text: m.text })),
          context: {
            missionId: params.mission ?? "001", ability: params.ability,
            personality: params.personality, goal: params.goal,
            learnerName: local.nextState.learnerName, step: local.nextState.step,
          },
        });
        reply = remote.reply;
      } catch (error) {
        console.warn("AI unavailable; using local reply", error);
      }
    }

    setMessages((m) => [...m, { id: `sofia-${Date.now()}`, role: "sofia", text: reply }]);
    setIsReplying(false);
    requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
  }

  const busy = isReplying || isTranscribing || isSofiaSpeaking;

  return (
    <SafeAreaView style={s.screen}>
      <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={s.header}>
          <Pressable onPress={() => router.back()} style={s.back}><Text style={s.backText}>‹</Text></Pressable>
          <View style={s.avatar}><Text style={s.avatarText}>S</Text></View>
          <View style={s.headerText}>
            <Text style={s.name}>Sofia</Text>
            <Text style={s.status}>{recorderState.isRecording ? "Listening…" : isTranscribing ? "Transcribing…" : isReplying ? "Thinking…" : "Mission 001 · Meet Sofia"}</Text>
          </View>
          <View style={s.step}><Text style={s.stepText}>{Math.min(missionState.step + 1, 3)}/3</Text></View>
        </View>

        <FlatList ref={listRef} data={messages} keyExtractor={(m) => m.id} contentContainerStyle={s.list}
          renderItem={({ item }) => <View style={[s.row, item.role === "learner" && s.rowLearner]}><View style={[s.bubble, item.role === "learner" ? s.learnerBubble : s.sofiaBubble]}><Text style={s.message}>{item.text}</Text></View></View>} />

        {missionState.completed ? (
          <View style={s.complete}>
            <Text style={s.completeEyebrow}>MISSION COMPLETE</Text>
            <Text style={s.completeTitle}>You introduced yourself.</Text>
            {saveError ? (
              <>
                <Text style={s.saveNotice}>{saveError}</Text>
                <Pressable
                  style={s.primary}
                  onPress={() => void finishMission({ missionId, xpAwarded: missionXp }).then((result) => { if (result) setIsSaved(true); })}
                >
                  <Text style={s.primaryText}>Try saving again</Text>
                </Pressable>
              </>
            ) : (
              <Pressable
                disabled={!isSaved}
                style={[s.primary, !isSaved && s.disabled]}
                onPress={() => router.push({ pathname: "/mission-complete", params: { ...params, missionId, earnedXp: String(missionXp), learnerName: missionState.learnerName ?? "" } })}
              >
                {isSaving && !isSaved
                  ? <ActivityIndicator />
                  : <Text style={s.primaryText}>Review mission</Text>}
              </Pressable>
            )}
          </View>
        ) : (
          <View style={s.composerArea}>
            <View style={s.helpRow}>{["💡 Hint","🌎 Translate","🔊 Repeat","🐢 Slow"].map(x => <Pressable key={x} style={s.help}><Text style={s.helpText}>{x}</Text></Pressable>)}</View>
            {voiceNotice && <View style={s.notice}><Text style={s.noticeText}>{voiceNotice}</Text></View>}
            <View style={s.composer}>
              <Pressable accessibilityLabel={recorderState.isRecording ? "Stop recording" : "Start recording"} disabled={busy} onPress={toggleRecording} style={[s.mic, recorderState.isRecording && s.micRecording, busy && s.disabled]}><Text style={s.micText}>{recorderState.isRecording ? "■" : isTranscribing ? "…" : "🎙️"}</Text></Pressable>
              <TextInput value={input} editable={!busy && !recorderState.isRecording} onChangeText={setInput} onSubmitEditing={submit} placeholder={recorderState.isRecording ? "Listening…" : "Speak or type your response…"} placeholderTextColor={theme.colors.textSecondary} style={s.input} />
              <Pressable disabled={!input.trim() || busy || recorderState.isRecording} onPress={submit} style={[s.send, (!input.trim() || busy || recorderState.isRecording) && s.disabled]}><Text style={s.sendText}>↑</Text></Pressable>
            </View>
            <Text style={s.note}>{transcriptionConfigured ? "Voice transcription ready · review before send" : "Voice capture ready · backend transcription not configured"}</Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen:{flex:1,backgroundColor:theme.colors.background},header:{minHeight:72,flexDirection:"row",alignItems:"center",paddingHorizontal:theme.spacing.md,borderBottomWidth:1,borderBottomColor:theme.colors.border},
  back:{width:40,height:40,borderRadius:20,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.surface},backText:{color:theme.colors.textPrimary,fontSize:30},avatar:{marginLeft:8,width:42,height:42,borderRadius:21,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.surfaceRaised,borderWidth:1,borderColor:theme.colors.accent},avatarText:{color:theme.colors.textPrimary,fontWeight:"800",fontSize:17},headerText:{flex:1,marginLeft:10},name:{color:theme.colors.textPrimary,fontWeight:"800",fontSize:16},status:{marginTop:2,color:theme.colors.textSecondary,fontSize:11},step:{paddingHorizontal:10,paddingVertical:6,borderRadius:999,backgroundColor:theme.colors.surface},stepText:{color:theme.colors.accent,fontSize:11,fontWeight:"800"},
  list:{padding:theme.spacing.md,paddingBottom:theme.spacing.lg},row:{marginBottom:10,alignItems:"flex-start"},rowLearner:{alignItems:"flex-end"},bubble:{maxWidth:"84%",paddingHorizontal:16,paddingVertical:12,borderRadius:18},sofiaBubble:{backgroundColor:theme.colors.surface,borderTopLeftRadius:6},learnerBubble:{backgroundColor:theme.colors.accent,borderTopRightRadius:6},message:{color:theme.colors.textPrimary,fontSize:16,lineHeight:23},composerArea:{padding:theme.spacing.md,borderTopWidth:1,borderTopColor:theme.colors.border},helpRow:{flexDirection:"row",gap:6,marginBottom:8},help:{flex:1,minHeight:34,alignItems:"center",justifyContent:"center",borderRadius:999,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border},helpText:{color:theme.colors.textSecondary,fontSize:10,fontWeight:"700"},notice:{padding:9,borderRadius:12,backgroundColor:theme.colors.surfaceRaised,marginBottom:8},noticeText:{color:theme.colors.textSecondary,fontSize:11,textAlign:"center"},composer:{flexDirection:"row",alignItems:"center",gap:8},mic:{width:52,height:52,borderRadius:26,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.surfaceRaised,borderWidth:1,borderColor:theme.colors.accent},micRecording:{backgroundColor:theme.colors.accent},micText:{fontSize:21,color:theme.colors.textPrimary},input:{flex:1,minHeight:52,paddingHorizontal:14,borderRadius:18,color:theme.colors.textPrimary,backgroundColor:theme.colors.surface,borderWidth:1,borderColor:theme.colors.border,fontSize:15},send:{width:52,height:52,borderRadius:26,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.accent},sendText:{color:theme.colors.textPrimary,fontSize:25,fontWeight:"800"},disabled:{opacity:.45},note:{marginTop:6,color:theme.colors.textSecondary,fontSize:10,textAlign:"center"},complete:{padding:theme.spacing.lg,borderTopWidth:1,borderTopColor:theme.colors.border,backgroundColor:theme.colors.surfaceRaised},completeEyebrow:{color:theme.colors.accent,fontSize:11,fontWeight:"800",letterSpacing:1},completeTitle:{marginTop:5,color:theme.colors.textPrimary,fontSize:22,fontWeight:"800"},saveNotice:{marginTop:10,color:theme.colors.textSecondary,fontSize:12},primary:{marginTop:16,minHeight:54,borderRadius:18,alignItems:"center",justifyContent:"center",backgroundColor:theme.colors.accent},primaryText:{color:theme.colors.textPrimary,fontSize:16,fontWeight:"800"},
});
