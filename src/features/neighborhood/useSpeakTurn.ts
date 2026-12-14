import { useCallback, useEffect, useRef, useState } from "react";
import { AppState, Platform } from "react-native";
import * as Speech from "expo-speech";
import { ExpoSpeechRecognitionModule as recognizer } from "expo-speech-recognition";
import { languageConfigs } from "../../data/languageConfig";
import { spokenReply } from "./learning";
import { resolveVoiceRoute, shouldStopVoiceOnAppState } from "./voiceRouting";
import type { Locale, StoryDestination } from "./worldModel";

type Status = "idle" | "starting" | "listening" | "permission" | "unavailable" | "localeUnavailable" | "missed";
type Attempt = { close: (abort: boolean) => void; awaitingPermission: boolean };
type Turn = {destination:StoryDestination;step:number;target:Locale};

export function useSpeakTurn() {
  const take = useRef<Attempt|null>(null);
  const [status,setStatus] = useState<Status>("idle");
  const [heard,setHeard] = useState("");
  const stop = useCallback(() => {
    take.current?.close(true);
    setStatus("idle"); setHeard("");
  },[]);
  useEffect(() => {
    const subscription=AppState.addEventListener("change", state=>{
      if(shouldStopVoiceOnAppState(state,take.current?.awaitingPermission ?? false))stop();
    });
    return () => { subscription.remove(); take.current?.close(true); };
  },[stop]);

  async function listen(turn:Turn, commit:(index:number)=>void) {
    if(take.current)return;
    setHeard("");
    setStatus("starting");
    const subs:{remove:()=>void}[]=[];
    let started=false;
    let timer:ReturnType<typeof setTimeout>|undefined;
    const attempt:Attempt={awaitingPermission:false,close(abort) {
      if(take.current!==attempt)return;
      take.current=null;
      clearTimeout(timer);
      for(const sub of subs)sub.remove();
      if(abort&&started){try{recognizer.abort();}catch{/* already closed */}}
    }};
    take.current=attempt;
    const fail=(value:Status)=>{
      if(take.current!==attempt)return;
      attempt.close(true);setStatus(value);
    };
    try{
      await Speech.stop();
      if(take.current!==attempt)return;
      if(Platform.OS==="web"&&!recognizer.isRecognitionAvailable()){fail("unavailable");return;}
      // The iOS probe uses the device's default locale, not the requested locale.
      // Android can actually tell us which target models are installed offline.
      const route=await resolveVoiceRoute(languageConfigs[turn.target].defaultVoiceLocale,
        Platform.OS==="android"&&recognizer.supportsOnDeviceRecognition(),
        async()=>(await recognizer.getSupportedLocales({})).installedLocales);
      if(take.current!==attempt)return;
      if(Platform.OS!=="web"){
        attempt.awaitingPermission=true;
        const permission=route.onDevice ? await recognizer.requestMicrophonePermissionsAsync() : await recognizer.requestPermissionsAsync();
        attempt.awaitingPermission=false;
        if(take.current!==attempt)return;
        if(!permission.granted){fail("permission");return;}
      }
      subs.push(recognizer.addListener("start",()=>{if(take.current===attempt)setStatus("listening");}));
      subs.push(recognizer.addListener("result",event=>{
        if(take.current!==attempt)return;
        const answer=spokenReply(turn.destination,turn.step,turn.target,event.isFinal,event.results);
        if(!answer)return;
        attempt.close(true);
        setHeard(answer.heard);
        setStatus(answer.index===undefined?"missed":"idle");
        if(answer.index!==undefined)commit(answer.index);
      }));
      subs.push(recognizer.addListener("end",()=>fail("missed")));
      subs.push(recognizer.addListener("error",event=>fail(
        event.error==="not-allowed"||event.error==="service-not-allowed" ? "permission" :
        event.error==="no-speech"||event.error==="speech-timeout" ? "missed" :
        event.error==="language-not-supported" ? "localeUnavailable" : "unavailable"
      )));
      timer=setTimeout(()=>fail("missed"),16000);
      started=true;
      recognizer.start({lang:route.language,
        continuous:false,interimResults:false,maxAlternatives:1,requiresOnDeviceRecognition:route.onDevice});
    }catch{fail("unavailable");}
  }
  return {status,heard,busy:status==="starting"||status==="listening",listen,stop};
}
