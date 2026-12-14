import * as Speech from "expo-speech";
import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, ActivityIndicator, Animated, AppState, ImageBackground, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from "react-native";
import { languageConfigs } from "../../data/languageConfig";
import type { LearningDirection } from "../../data/languageConfig";
import { destinations, district, encounters, isDestination, places } from "./worldModel";
import { isDowntown, isStory, travelNeighbors, tripStatus } from "./trip";
import type { DowntownPlace, WorldPlace } from "./trip";
import { missionPractice, recallChoice } from "./learning";
import { useSpeakTurn } from "./useSpeakTurn";
import { useWorldSave } from "./useWorldSave";

const art={
  map:require("../../../assets/neighborhood-trip/map.jpg"),
  cafe:require("../../../assets/neighborhood-trip/cafe.jpg"),
  market:require("../../../assets/neighborhood-trip/market.jpg"),
  transit:require("../../../assets/neighborhood-trip/transit.jpg"),
  downtown:require("../../../assets/neighborhood-trip/downtown.jpg"),
  clock:require("../../../assets/downtown-walk/clock.jpg"),
  canal:require("../../../assets/downtown-walk/canal.jpg"),
  lantern:require("../../../assets/downtown-walk/lantern.jpg"),
  sofia:require("../../../assets/neighborhood-voice/sofia.png"),
  cafeStage:require("../../../assets/neighborhood-voice/cafe-stage.jpg"),
};

const downtownCopy={
  downtown:{name:{en:"Central Plaza",es:"Plaza Central"}, chapter:"01 / 04", blurb:{
    en:"Mateo’s note says “by the lanterns.” You see a clock street and a river bridge. A local by the clock might know the way.",
    es:"La nota de Mateo dice «junto a los faroles». Ves una calle con un reloj y un puente sobre el río. Pregunta junto al reloj."}},
  clock:{name:{en:"Clock Street",es:"Calle del Reloj"}, chapter:"02 / 04", blurb:{
    en:"Inés pauses beside the old clock. This is a good place to ask for directions.",
    es:"Inés se detiene junto al reloj antiguo. Es un buen lugar para pedir direcciones."}},
  canal:{name:{en:"River Bridge",es:"Puente del Río"}, chapter:"03 / 04", blurb:{
    en:"The bridge ends at the water. No lanterns here. Head back to the plaza and try Clock Street.",
    es:"El puente termina junto al agua. Aquí no hay faroles. Vuelve a la plaza y prueba por la Calle del Reloj."}},
  lantern:{name:{en:"Lantern Garden",es:"Jardín de los Faroles"}, chapter:"04 / 04", blurb:{
    en:"Warm lanterns hang over the garden. Mateo waves from beneath the arbor.",
    es:"Los faroles iluminan el jardín. Mateo te saluda desde la pérgola."}},
} satisfies Record<DowntownPlace,{name:{en:string;es:string}; chapter:string; blurb:{en:string;es:string}}>;

// Landmark coordinates correspond to the dedicated panorama crop.
const landmarkPins={plaza:{x:51,y:49},cafe:{x:25,y:27},market:{x:80,y:31},transit:{x:75,y:80}};
const words = {
  en: {
    title:"Plaza District", subtitle:"A little neighborhood. A new language. The rest is up to you.",
    world:"YACASI / WORLD 01", preview:"PRIVATE PREVIEW", language:"Practice: Spanish · Help: English", flip:"Switch to English practice",
    recall:"Your reply in Spanish", send:"Say it", model:"One way to say it", incorrect:"Try a different Spanish phrase. Listen again or use a hint.", coaching:"Use Spanish to order, pay, and find your way. English is there when you need help.",
    voice:"Speak to the character", modelAudio:"Hear an example reply", typing:"Type instead",
    stopMic:"Stop listening", micInfo:"Your device or browser may use its online speech service. Yacasi doesn’t store your audio.",
    listening:"Listening…", starting:"Starting microphone…", permission:"Microphone permission was blocked. Allow it or type instead.",
    unavailable:"Speech recognition isn’t available here. You can type instead.",
    localeUnavailable:"Speech recognition for Spanish isn’t available on this device. Listen to the example or type in Spanish.", missed:"Try saying it again, hear the example, or type instead.", heard:"I heard",
    back:"Back", here:"You are here", walk:"Walk to", ride:"Ride back to", close:"Leave", talk:"Talk to", step:"Conversation",
    nearby:"Nearby streets", tune:"Listen", hint:"Get a hint", hide:"Hide hint", retry:"Try another reply",
    next:"Continue the conversation", finish:"Finish the conversation", passport:"Neighborhood passport",
    stamp:"Stamp earned", map:"Back to the map", help:"Tap a pin or walk from the list below.",
    plaza:"Try any location, or take your first trip Downtown.",
    legacy:"Original guide mission", noAudio:"Audio isn’t available on this device right now.",
    feedback:"NPC reply", action:"Choose a reply", saveFailed:"Couldn’t save your place on this device.",
    explore:"Visit all three places in any order.", trip:"TRIP JOURNAL", tripTitle:"Meet a friend Downtown",
    start:"Take the trip", available:"Pick up coffee and two apples, then catch the bus.",
    "need-both":"Pick up coffee and two apples in either order.",
    "need-cafe":"You have the apples. Pick up coffee next.",
    "need-market":"You have the coffee. Head to the market for apples.",
    readyTrip:"You have both errands done. Ask the driver how to get Downtown.",
    arrived:"You made it Downtown. This stop is now open.",
    downtown:"Downtown", met:"Meet Mateo", directions:"Confirm the route with Inés", shortcut:"Garden shortcut",
    route:"Past the clock · stone bridge · left", meetup:"You met Mateo. The garden path now connects straight to the bus stop.",
    mapCity:"Back to city streets", stampCity:"Conversation complete", askNext:"Walk to Lantern Garden",
    coffee:"Pick up coffee", apples:"Buy two apples", bus:"Ride the bus", visit:"Visit",
  },
  es: {
    title:"Barrio de la Plaza", subtitle:"Un barrio. Un idioma nuevo. Tú decides el camino.",
    world:"YACASI / MUNDO 01", preview:"VISTA PREVIA PRIVADA", language:"Práctica: inglés · Ayuda: español", flip:"Cambiar a práctica de español",
    recall:"Tu respuesta en inglés", send:"Decirlo", model:"Una forma de decirlo", incorrect:"Prueba otra frase en inglés. Escucha de nuevo o usa una pista.", coaching:"Usa el inglés para pedir, pagar y encontrar el camino. El español está para ayudarte.",
    voice:"Hablar con el personaje", modelAudio:"Escuchar una respuesta de ejemplo", typing:"Escribir en vez de hablar",
    stopMic:"Dejar de escuchar", micInfo:"Tu dispositivo o navegador puede usar su servicio de voz en línea. Yacasi no guarda tu audio.",
    listening:"Escuchando…", starting:"Activando el micrófono…", permission:"El micrófono está bloqueado. Dale permiso o escribe tu respuesta.",
    unavailable:"El reconocimiento de voz no está disponible aquí. Puedes escribir tu respuesta.",
    localeUnavailable:"Este dispositivo no puede reconocer el inglés. Escucha el ejemplo o escribe en inglés.", missed:"Inténtalo de nuevo, escucha el ejemplo o escribe.", heard:"Escuché",
    back:"Atrás", here:"Estás aquí", walk:"Caminar a", ride:"Volver en guagua a", close:"Salir", talk:"Hablar con", step:"Conversación",
    nearby:"Calles cercanas", tune:"Escuchar", hint:"Ver una pista", hide:"Ocultar pista", retry:"Probar otra respuesta",
    next:"Seguir conversando", finish:"Terminar la conversación", passport:"Pasaporte del barrio",
    stamp:"Sello ganado", map:"Volver al mapa", help:"Toca un punto en el mapa o usa la lista para caminar.",
    plaza:"Visita cualquier lugar o haz tu primer viaje al centro.",
    legacy:"Misión original con tu guía", noAudio:"El audio no está disponible en este dispositivo ahora.",
    feedback:"Respuesta del personaje", action:"Elige una respuesta", saveFailed:"No se pudo guardar tu lugar en este dispositivo.",
    explore:"Visita los tres lugares en el orden que quieras.", trip:"DIARIO DEL VIAJE", tripTitle:"Encuéntrate con una amistad en el centro",
    start:"Empezar el viaje", available:"Compra café y dos manzanas, y después toma la guagua.",
    "need-both":"Compra café y dos manzanas en el orden que quieras.",
    "need-cafe":"Ya tienes las manzanas. Ahora busca el café.",
    "need-market":"Ya tienes el café. Ve al mercado por las manzanas.",
    readyTrip:"Terminaste los mandados. Pregúntale al chofer cómo llegar al centro.",
    arrived:"Llegaste al centro. Ya puedes volver cuando quieras.",
    downtown:"Centro", met:"Encontrarte con Mateo", directions:"Confirmar la ruta con Inés", shortcut:"Atajo al jardín",
    route:"Pasa el reloj · puente de piedra · izquierda", meetup:"Encontraste a Mateo. El camino del jardín ya conecta con la parada de guagua.",
    mapCity:"Volver a las calles del centro", stampCity:"Conversación completada", askNext:"Camina al Jardín de los Faroles",
    coffee:"Buscar café", apples:"Comprar dos manzanas", bus:"Viajar en guagua", visit:"Visitar",
  },
};

type Props = {
  direction: LearningDirection; scope: string; preview?: boolean;
  onBack?: () => void; onDirection?: () => void; onLegacy?: () => void;
};
export function Neighborhood({direction,scope,preview,onBack,onDirection,onLegacy}:Props){
  const ui=words[direction.native];
  const {game,ready,failed,dispatch}=useWorldSave(scope,direction);
  const {height,width}=useWindowDimensions();
  const [showHint,setShowHint]=useState(false);
  const [audioError,setAudioError]=useState(false);
  const mic=useSpeakTurn();
  const playback=useRef(0);
  const [showTyping,setShowTyping]=useState(false);
  const [reply,setReply]=useState("");
  const reaction=useRef(new Animated.Value(0)).current;
  const greeting=useRef(new Animated.Value(0)).current;
  const player=useRef(new Animated.ValueXY()).current;
  const [reduceMotion,setReduceMotion]=useState(true);
  const [incorrect,setIncorrect]=useState(false);
  const {place,session,stamps,trip,downtown}=game;
  const scroll=useRef<ScrollView>(null);
  const status=tripStatus(trip);
  const walkable=travelNeighbors(game);
  const language=direction.native, target=direction.learning;
  const city=isDowntown(place)?place:undefined;
  const neighborhood=!city && !session;
  const encounterAt=session?.destination ?? (isStory(place)?place:undefined);
  // Name stays attached to the illustrated character even when the study direction flips.
  const npc=encounterAt ? {cafe:"Sofía",market:"Luis",transit:"María",clock:"Inés",lantern:"Mateo"}[encounterAt] : "";
  const encounter=encounterAt ? encounters[encounterAt] : undefined;
  const scene=session && encounter?.scenes[session.step];
  const practice=session && missionPractice(session.destination,session.step);
  const sample=practice && scene?.choices.find(choice=>choice.advances)?.line[target];
  const landscape=width>height;
  const mapWidth=Math.min(width-32,landscape?340:477);
  const mapHeight=Math.round(mapWidth*1.2);
  const location=(p:WorldPlace)=>isDowntown(p)?downtownCopy[p].name[language]:district[p].name[language];
  const walkLabel=(id:WorldPlace)=>id==="transit"&&city ? `${ui.ride} ${location(id)}` :
      id==="lantern" && place==="transit" ? `${ui.shortcut}: ${location(id)}` : `${ui.walk} ${location(id)}`;
  const steps:[[boolean,string],[boolean,string],[boolean,string]]=[[trip.cafe,ui.coffee],[trip.market,ui.apples],[trip.arrived,ui.bus]];
  useEffect(()=>{
    const cancel=()=>{playback.current++;void Speech.stop().catch(()=>undefined);};
    const sub=AppState.addEventListener("change",state=>{if(state==="background")cancel();});
    return ()=>{sub.remove();cancel();};
  },[]);
  useEffect(()=>{
    let active=true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value=>{if(active)setReduceMotion(value);},()=>undefined);
    const sub=AccessibilityInfo.addEventListener("reduceMotionChanged",setReduceMotion);
    return ()=>{active=false;sub.remove();};
  },[]);
  useEffect(()=>{
    const position=city?null:landmarkPins[place as keyof typeof landmarkPins];
    if(!position)return;
    const move=Animated.spring(player,{toValue:{x:mapWidth*position.x/100-12,y:mapHeight*position.y/100-45},
      speed:13,bounciness:2,useNativeDriver:true});
    if(reduceMotion)player.setValue({x:mapWidth*position.x/100-12,y:mapHeight*position.y/100-45});
    else move.start();
    return ()=>move.stop();
  },[city,mapHeight,mapWidth,place,player,reduceMotion]);
  const cafeActive=session?.destination==="cafe";
  useEffect(()=>{
    if(!cafeActive||reduceMotion)return;
    greeting.setValue(1);
    const move=Animated.spring(greeting,{toValue:0,speed:12,bounciness:6,useNativeDriver:true});
    move.start();
    return ()=>move.stop();
  },[cafeActive,greeting,reduceMotion]);
  useEffect(()=>{
    const next=mic.busy?-1:session?.feedback?.advance ? 1 : 0;
    if(reduceMotion){reaction.setValue(0);return;}
    const response=Animated.sequence([
      Animated.timing(reaction,{toValue:next,duration:180,useNativeDriver:true}),
      Animated.timing(reaction,{toValue:mic.busy?-.6:0,duration:260,useNativeDriver:true}),
    ]);
    response.start();
    return ()=>response.stop();
  },[reaction,mic.busy,session?.feedback?.advance,reduceMotion]);
  function speak(text:string){
    mic.stop();setAudioError(false);
    const request=++playback.current;
    const onError=()=>{if(playback.current===request)setAudioError(true);};
    void Speech.stop().then(()=>{
      if(playback.current!==request)return;
      Speech.speak(text,{language:languageConfigs[target].defaultVoiceLocale,rate:.88,onError});
    }).catch(onError);
  }
  function clearScene(){
    playback.current++;
    mic.stop();setShowTyping(false);setShowHint(false);setAudioError(false);setReply("");setIncorrect(false);void Speech.stop().catch(()=>undefined);
  }
  function sendReply(){
    if(!session||!reply.trim())return;
    const index=recallChoice(session.destination,session.step,target,reply);
    if(index===undefined){setIncorrect(true);return;}
    clearScene();
    dispatch({type:"reply",index});
  }
  function startVoice(){
    if(!session||!practice)return;
    playback.current++;
    setIncorrect(false);setShowHint(false);
    void mic.listen({destination:session.destination,step:session.step,target},index=>{
      dispatch({type:"reply",index});
      const response=scene?.choices[index].result[target];
      if(response)speak(response);
    });
  }
  function exit(){clearScene();dispatch({type:"close-talk"});}
  function moveTop(){scroll.current?.scrollTo({y:0,animated:false});}
  function walk(p:WorldPlace){clearScene();dispatch({type:"move",place:p});if(city||isDowntown(p))moveTop();}
  function talk(){clearScene();dispatch({type:"talk"});if(city)moveTop();}
  function advance(){clearScene();dispatch({type:"advance"});}
  if(!ready)return <SafeAreaView style={[s.screen,s.loading]}><ActivityIndicator color="#F4BE81"/></SafeAreaView>;
  return <SafeAreaView style={s.screen}>
    <ScrollView ref={scroll} contentContainerStyle={s.page} keyboardShouldPersistTaps="handled">
      <View style={s.header}>
        {onBack&&<Control label={ui.back} onPress={onBack} compact/>}
        <Text style={s.kicker}>{ui.world}</Text>
        {preview&&<Text style={s.tag}>{ui.preview}</Text>}
      </View>
      <Text accessibilityRole="header" style={s.title}>{city?ui.downtown:ui.title}</Text>
      <Text style={s.caption}>{city?ui.tripTitle:ui.subtitle}</Text>
      <View style={s.line}>
        <Text style={s.language}>{ui.language}</Text>
        {onDirection&&<Control label={ui.flip} onPress={onDirection} compact/>}
      </View>
      {neighborhood&&<Text style={s.helper}>{ui.coaching}</Text>}

      {neighborhood ? <>
        <ImageBackground source={art.map} imageStyle={s.backdrop} resizeMode="stretch" style={[s.canvas,{height:mapHeight,maxWidth:landscape?340:477}]} accessibilityIgnoresInvertColors>
          <View pointerEvents="none" style={s.mapShade}/>
          {places.map(id=>{
            const position=landmarkPins[id], current=place===id, canWalk=walkable.includes(id);
            const done=isDestination(id)&&stamps.includes(id);
            return <Pressable key={id}
              accessibilityRole="button"
              accessibilityLabel={current ? `${ui.here}: ${location(id)}` : `${ui.walk} ${location(id)}`}
              accessibilityState={{disabled:!canWalk,selected:current}}
              disabled={!canWalk} onPress={()=>walk(id)}
              style={({pressed})=>[s.pin,{left:`${position.x}%`,top:`${position.y}%`},current&&s.currentPin,pressed&&s.pressed]}>
              <Text style={s.pinSymbol}>{current?"◆":canWalk?"◇":"·"}</Text>
              <Text numberOfLines={1} style={s.pinText}>{location(id)}{done?" ✓":""}</Text>
            </Pressable>;
          })}
          <Animated.View pointerEvents="none" accessible={false} style={[s.player,{transform:player.getTranslateTransform()}]}>
            <Text style={s.playerText}>●</Text>
          </Animated.View>
          <View style={s.mapBadge}><Text style={s.mapBadgeText}>{ui.here} · {location(place)}</Text></View>
        </ImageBackground>
        <View style={s.line}>
          <Text style={s.helper}>{ui.help}</Text>
          {status==="available"&&<Control label={ui.start} onPress={()=>dispatch({type:"start-trip"})} primary compact/>}
        </View>
        <View style={s.placePanel}>
          <Text accessibilityLiveRegion="polite" style={s.kicker}>{ui.here} · {location(place)}</Text>
          <Text style={s.cardTitle}>{npc||location(place)}</Text>
          <Text style={s.caption}>{encounter?.task[language]??ui.plaza}</Text>
          {isDestination(place)&&<Control label={`${ui.talk} ${npc}`} onPress={talk} primary/>}
          <Text style={s.helper}>{ui.nearby}</Text>
          <View style={s.walkRow}>{walkable.map(id=><Control key={id}
            label={walkLabel(id)} onPress={()=>walk(id)} compact/>)}</View>
          {onLegacy&&place==="cafe"&&<Control label={ui.legacy} onPress={onLegacy} compact/>}
        </View>
      </> : city&&!session ? (
        <View style={[s.sceneFrame,landscape&&s.sceneFrameWide]}>
          <ImageBackground source={art[city]} imageStyle={s.scenePainting} accessibilityIgnoresInvertColors
            style={[s.sceneArt,landscape&&s.sceneArtWide]} resizeMode="cover">
            <View style={s.npcPlate}><Text style={s.kicker}>{downtownCopy[city].chapter}</Text>
              <Text style={s.npcName}>{location(city)}</Text></View>
          </ImageBackground>
          <View style={[s.dialogue,landscape&&s.dialogueWide]}>
            <Text style={s.kicker}>{ui.here} · {location(city)}</Text>
            <Text accessibilityRole="header" style={s.cardTitle}>{npc||location(city)}</Text>
            <Text style={s.caption}>{city==="lantern"&&downtown.met?ui.meetup:downtownCopy[city].blurb[language]}</Text>
            {isStory(city)&&<Control label={`${ui.talk} ${npc}`} onPress={talk} primary/>}
            <Text style={s.helper}>{ui.nearby}</Text>
            {walkable.map(id=><Control key={id} label={walkLabel(id)} onPress={()=>walk(id)} compact/>)}
          </View>
        </View>
      ) : session&&encounterAt&&encounter&&(
        <View style={[s.sceneFrame,landscape&&s.sceneFrameWide]}>
          <ImageBackground source={encounterAt==="cafe"?art.cafeStage:art[encounterAt]} style={[s.sceneArt,landscape&&s.sceneArtWide]} imageStyle={s.scenePainting} accessibilityIgnoresInvertColors resizeMode="cover">
            {encounterAt==="cafe"&&<Animated.Image accessibilityLabel="Sofía" source={art.sofia} resizeMode="contain"
              style={[s.sprite,{transform:[
                {translateX:greeting.interpolate({inputRange:[0,1],outputRange:[0,46]})},
                {translateY:reaction.interpolate({inputRange:[-1,0,1],outputRange:[8,0,-9]})},
                {rotate:reaction.interpolate({inputRange:[-1,0,1],outputRange:["-4deg","0deg","3deg"]})},
                {scale:reaction.interpolate({inputRange:[-1,0,1],outputRange:[1.045,1,1.02]})},
              ]}]}/>}
            <Animated.View style={[s.npcPlate,{transform:[{translateY:reaction.interpolate({inputRange:[-1,0,1],outputRange:[-3,0,-8]})},{scale:reaction.interpolate({inputRange:[-1,0,1],outputRange:[1.02,1,1.05]})}]}]}>
              <Text style={s.npcName}>{npc}</Text><Text style={s.kicker}>{mic.busy?ui.listening:location(encounterAt)}</Text>
            </Animated.View>
          </ImageBackground>
          <View style={[s.dialogue,landscape&&s.dialogueWide]}>
            {session.complete ? <>
              <Text style={s.kicker}>{city?ui.stampCity:ui.stamp}</Text>
              <Text style={s.cardTitle} accessibilityLiveRegion="polite">{encounter.stamp[language]}</Text>
              <Text style={s.caption}>{city==="lantern"?ui.meetup:city==="clock"?ui.askNext:ui.explore}</Text>
              <Control label={city?ui.mapCity:ui.map} onPress={exit} primary/>
            </> : scene&&<>
              <View style={s.line}>
                <Text style={s.kicker}>{ui.step} {session.step+1}/{encounter.scenes.length}</Text>
                <Control label={ui.close} onPress={exit} compact/>
              </View>
              <Text style={s.caption}>{encounter.task[language]}</Text>
              <View style={s.quote} accessibilityLiveRegion="polite">
                <Text style={s.speech}>{session.feedback?.text[target]??scene.prompt[target]}</Text>
                <Control label={ui.tune} onPress={()=>speak(session.feedback?.text[target]??scene.prompt[target])} compact/>
              </View>
              {audioError&&<Text accessibilityRole="alert" style={s.helper}>{ui.noAudio}</Text>}
              {!session.feedback ? <>
                <Control label={showHint?ui.hide:ui.hint} onPress={()=>setShowHint(!showHint)} compact/>
                {showHint&&<View style={s.quote}>
                  <Text accessibilityLiveRegion="polite" style={s.helper}>{scene.hint[language]}</Text>
                  {sample&&<>
                    <Text style={s.helper}>{ui.model}</Text>
                    <Text style={s.speech}>{sample}</Text>
                    <Control label={ui.tune} onPress={()=>speak(sample)} compact/>
                  </>}
                </View>}
                {practice ? <>
                  <Text style={s.caption}>{practice[language]}</Text>
                  {sample&&<Control label={ui.modelAudio} onPress={()=>speak(sample)} compact/>}
                  <Control label={mic.busy?ui.stopMic:ui.voice} onPress={mic.busy?mic.stop:startVoice} primary/>
                  <Text style={s.helper}>{ui.micInfo}</Text>
                  {mic.status!=="idle"&&<Text accessibilityLiveRegion="polite" style={s.helper}>{ui[mic.status]}</Text>}
                  {mic.heard!==""&&<Text accessibilityLiveRegion="polite" style={s.helper}>{ui.heard}: {mic.heard}</Text>}
                  {!showTyping&&<Control label={ui.typing} onPress={()=>{mic.stop();setShowTyping(true);}} compact/>}
                  {showTyping&&<>
                  <Text style={s.helper}>{ui.recall}</Text>
                  <TextInput accessibilityLabel={ui.recall} style={s.reply} value={reply}
                    onChangeText={value=>{setReply(value);setIncorrect(false);setShowHint(false);}}
                    autoCorrect={false} maxLength={240} returnKeyType="send" onSubmitEditing={sendReply}/>
                  {incorrect&&<Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={s.helper}>{ui.incorrect}</Text>}
                  <Control label={ui.send} onPress={sendReply} primary disabled={!reply.trim()}/>
                  </>}
                </> : <>
                  <Text style={s.helper}>{ui.action}</Text>
                  {scene.choices.map((choice,index)=><Control key={choice.line[target]} label={choice.line[target]}
                    onPress={()=>{clearScene();dispatch({type:"reply",index});}}/>)}
                </>}
              </> : <>
                <Text style={s.helper}>{ui.feedback}</Text>
                <Control label={!session.feedback.advance?ui.retry:session.step+1===encounter.scenes.length?ui.finish:ui.next}
                  onPress={advance} primary/>
              </>}
            </>}
          </View>
        </View>
      )}

      <View style={s.journal}>
        <Text style={s.kicker}>{ui.trip}</Text>
        <Text accessibilityRole="header" style={s.cardTitle}>{ui.tripTitle}</Text>
        <Text accessibilityLiveRegion="polite" style={s.caption}>{status==="ride"?ui.readyTrip:ui[status]}</Text>
        {status!=="available"&&<View style={s.walkRow}>{steps.map(([done,label])=><Text key={label} style={[s.journalTask,done&&s.done]}>{done?"✓":"○"} {label}</Text>)}</View>}
      </View>
      {trip.arrived&&<View style={s.cityJournal}>
        <Text style={s.kicker}>{ui.downtown}</Text>
        <Text accessibilityRole="header" style={s.cardTitle}>{ui.met}</Text>
        <View style={s.walkRow}>
          <Text style={[s.journalTask,downtown.directions&&s.done]}>{downtown.directions?"✓":"○"} {ui.directions}</Text>
          <Text style={[s.journalTask,downtown.met&&s.done]}>{downtown.met?"✓":"○"} {ui.met}</Text>
          <Text style={[s.journalTask,downtown.met&&s.done]}>{downtown.met?"✓":"○"} {ui.shortcut}</Text>
        </View>
        {downtown.directions&&<Text style={s.cityRoute}>{ui.route}</Text>}
      </View>}
      <View style={s.passport}>
        <Text accessibilityRole="header" style={s.cardTitle}>{ui.passport} · {stamps.length}/{destinations.length}</Text>
        <View style={s.walkRow}>{destinations.map(d=><Text key={d} style={[s.journalTask,stamps.includes(d)&&s.done]}>{district[d].icon} {location(d)}{stamps.includes(d)?" ✓":""}</Text>)}</View>
        {failed&&<Text accessibilityRole="alert" style={s.helper}>{ui.saveFailed}</Text>}
      </View>
    </ScrollView>
  </SafeAreaView>;
}

function Control({label,onPress,primary,compact,disabled}:{label:string;onPress:()=>void;primary?:boolean;compact?:boolean;disabled?:boolean}){
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} accessibilityState={{disabled}} onPress={onPress}
    style={({pressed})=>[s.control,compact&&s.compact,primary&&s.primary,(disabled||pressed)&&s.pressed]}>
    <Text style={[s.controlText,primary&&s.primaryText]}>{label}</Text>
  </Pressable>;
}

const s=StyleSheet.create({
  screen:{flex:1,backgroundColor:"#0D171D"},
  loading:{justifyContent:"center"},
  page:{width:"100%",maxWidth:652,alignSelf:"center",paddingHorizontal:16,paddingTop:15,paddingBottom:45,gap:10},
  header:{flexDirection:"row",alignItems:"center",flexWrap:"wrap",gap:9},
  kicker:{fontSize:11,color:"#F7C98F",fontWeight:"800",letterSpacing:1,textTransform:"uppercase"},
  tag:{color:"#B8E1CB",borderRadius:15,borderWidth:1,borderColor:"#406555",paddingHorizontal:8,paddingVertical:3,fontSize:10,fontWeight:"800"},
  title:{color:"#FFF3DD",fontSize:33,fontWeight:"900",letterSpacing:-1,lineHeight:39},
  caption:{color:"#D3DCD3",fontSize:15,lineHeight:21},
  line:{flexDirection:"row",alignItems:"center",flexWrap:"wrap",gap:7,justifyContent:"space-between"},
  language:{color:"#B8DDCA",fontSize:13,fontWeight:"800"},
  canvas:{width:"100%",alignSelf:"center",backgroundColor:"#253647",borderRadius:23,borderWidth:1,borderColor:"#906746",overflow:"hidden"},
  backdrop:{borderRadius:22},
  mapShade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(18,30,35,.13)"},
  pin:{position:"absolute",width:82,minHeight:45,alignItems:"center",justifyContent:"center",marginLeft:-41,marginTop:-22,
    paddingHorizontal:3,borderRadius:22,borderWidth:1,borderColor:"#E0BB89",backgroundColor:"rgba(18,30,36,.9)",gap:0},
  currentPin:{borderColor:"#FFE2AD",borderWidth:2,backgroundColor:"#435E4D",zIndex:2},
  pinSymbol:{color:"#FFE1A8",fontSize:15,lineHeight:16},
  pinText:{fontSize:12,fontWeight:"900",color:"#FFF4DD"},
  mapBadge:{position:"absolute",bottom:10,left:9,backgroundColor:"rgba(19,30,35,.94)",paddingVertical:6,paddingHorizontal:9,borderRadius:12},
  mapBadgeText:{color:"#FFECCE",fontSize:11,fontWeight:"700"},
  helper:{color:"#BFCFD0",fontSize:13,lineHeight:18},
  placePanel:{paddingVertical:11,paddingHorizontal:4,gap:7},
  cardTitle:{fontSize:20,fontWeight:"900",color:"#FFF4E2"},
  walkRow:{flexDirection:"row",flexWrap:"wrap",gap:7},
  sceneFrame:{borderRadius:23,borderWidth:1,borderColor:"#8F6B50",backgroundColor:"#1C292C",overflow:"hidden"},
  sceneFrameWide:{flexDirection:"row",alignItems:"stretch"},
  sceneArt:{height:234,width:"100%",justifyContent:"flex-end",alignItems:"flex-start",backgroundColor:"#343838"},
  sceneArtWide:{width:"42%",height:"auto",minHeight:260},
  scenePainting:{width:"100%"},
  sprite:{position:"absolute",width:"76%",height:"107%",left:"12%",bottom:-14},
  player:{position:"absolute",left:0,top:0,zIndex:3,width:24,height:24,borderRadius:12,backgroundColor:"#F4C38B",borderColor:"#FFF2D9",borderWidth:2,justifyContent:"center",alignItems:"center"},
  playerText:{fontSize:11,fontWeight:"900",color:"#304553"},
  npcPlate:{alignSelf:"flex-start",backgroundColor:"#172428",borderTopRightRadius:16,paddingHorizontal:12,paddingVertical:6,gap:2},
  npcName:{fontSize:20,fontWeight:"900",color:"#FFF1D9"},
  dialogue:{padding:13,gap:8,backgroundColor:"#192A31"},
  dialogueWide:{flex:1,minWidth:0},
  quote:{backgroundColor:"#101E25",borderRadius:13,borderLeftWidth:2,borderColor:"#D6AA77",padding:10,gap:7},
  speech:{color:"#FFF3DD",fontSize:19,fontWeight:"800",lineHeight:25},
  reply:{minHeight:46,padding:10,borderWidth:1,borderColor:"#7D9A91",borderRadius:12,backgroundColor:"#101E25",color:"#FFF3DD",fontSize:16},
  control:{backgroundColor:"#243943",borderColor:"#52736E",borderWidth:1,borderRadius:12,paddingHorizontal:11,paddingVertical:8,
    minHeight:45,justifyContent:"center",alignItems:"flex-start"},
  compact:{alignSelf:"flex-start",paddingHorizontal:9,minHeight:44},
  primary:{backgroundColor:"#F4C38B",borderColor:"#F4C38B"},
  controlText:{color:"#FFF3DB",fontSize:14,fontWeight:"800"},
  primaryText:{color:"#262F28"},
  pressed:{opacity:.72},
  journal:{padding:12,borderRadius:19,backgroundColor:"#202D2E",borderWidth:1,borderColor:"#7B664F",gap:7},
  cityJournal:{padding:12,borderRadius:19,backgroundColor:"#202C42",borderWidth:1,borderColor:"#5C6892",gap:7},
  cityRoute:{color:"#F6CF9D",fontSize:13,fontWeight:"800",lineHeight:19},
  passport:{padding:11,gap:6,borderLeftWidth:1,borderColor:"#537771"},
  journalTask:{color:"#F2EBDD",fontSize:12,fontWeight:"800",paddingHorizontal:8,paddingVertical:5,backgroundColor:"#253A3C",borderRadius:12},
  done:{color:"#D8F7DC",backgroundColor:"#365342"},
});
