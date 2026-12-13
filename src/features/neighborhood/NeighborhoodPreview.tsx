import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Neighborhood } from "./Neighborhood";
import { worldDirection } from "./worldModel";

const key = "yacasi.offline-preview.target";
export function NeighborhoodPreview() {
  const [target,setTarget]=useState<"en"|"es"|null>(null);
  useEffect(()=>{
    let active=true;
    AsyncStorage.getItem(key).then(value=>{if(active)setTarget(value==="en"?"en":"es");},
      ()=>{if(active)setTarget("es");});
    return ()=>{active=false;};
  },[]);
  if(!target)return <View style={{flex:1,backgroundColor:"#101B23",justifyContent:"center"}}><ActivityIndicator /></View>;
  function switchDirection(){
    const next=target==="es"?"en":"es";
    setTarget(next);
    void AsyncStorage.setItem(key,next).catch(()=>undefined);
  }
  return <Neighborhood key={target} direction={worldDirection(undefined,target)} scope="offline-preview" preview onDirection={switchDirection}/>;
}
