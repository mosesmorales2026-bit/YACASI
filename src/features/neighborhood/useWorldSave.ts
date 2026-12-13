import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState } from "react";
import type { LearningDirection } from "../../data/languageConfig";
import { stampKey } from "./worldModel";
import { createWorldGame, decodeWorldGame, transitionWorld, worldSaveKey } from "./trip";
import type { WorldAction, WorldGame } from "./trip";

const pendingWrites = new Map<string,Promise<void>>();
function queueWrite(key:string, game:WorldGame) {
  const next=(pendingWrites.get(key) ?? Promise.resolve()).catch(()=>undefined)
    .then(()=>AsyncStorage.setItem(key,JSON.stringify(game)));
  pendingWrites.set(key,next);
  return next.finally(()=>{if(pendingWrites.get(key)===next)pendingWrites.delete(key);});
}

/** One local-only save, scoped to the existing account and study direction. */
export function useWorldSave(scope:string,direction:LearningDirection) {
  const key=worldSaveKey(scope,direction), oldKey=stampKey(scope,direction);
  const reference=useRef(createWorldGame([]));
  const [game,setGame]=useState(reference.current);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const mounted=useRef(false);
  useEffect(()=>{
    mounted.current=true;
    let active=true;
    async function load(){
      try{
        await pendingWrites.get(key)?.catch(()=>undefined);
        const [raw,legacy]=await Promise.all([AsyncStorage.getItem(key),AsyncStorage.getItem(oldKey)]);
        let stamps:unknown=null;
        try{stamps=JSON.parse(legacy??"null");}catch{}
        if(active){reference.current=decodeWorldGame(raw,stamps);setGame(reference.current);}
      }catch{if(active)setFailed(true);}
      finally{if(active)setReady(true);}
    }
    void load();
    return ()=>{active=false;mounted.current=false;};
  },[key,oldKey]);
  function dispatch(action:WorldAction) {
    if(!ready)return;
    const next=transitionWorld(reference.current,action);
    if(next===reference.current)return;
    reference.current=next;
    setGame(next);
    void queueWrite(key,next).then(
      ()=>{if(mounted.current)setFailed(false);},
      ()=>{if(mounted.current)setFailed(true);},
    );
  }
  return {game,ready,failed,dispatch};
}
