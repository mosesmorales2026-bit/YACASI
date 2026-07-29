import { useCallback, useEffect, useState } from "react";
import { DailyPracticeSession } from "../domain/dailyPractice";
import { useAuth } from "../providers/AuthProvider";
import { getOrCreateDailyPractice } from "../services/dailyPractice/getOrCreateDailyPractice";
import { completePracticeActivity } from "../services/dailyPractice/practiceRepository";
export function useDailyPractice(){ const {learner}=useAuth(); const [session,setSession]=useState<DailyPracticeSession|null>(null); const [isLoading,setIsLoading]=useState(true); const [error,setError]=useState<string|null>(null);
 const refresh=useCallback(async()=>{ if(!learner){setSession(null);setIsLoading(false);return;} setIsLoading(true);setError(null);try{setSession(await getOrCreateDailyPractice(learner.id));}catch(e){setError(e instanceof Error?e.message:'Unable to load daily practice.');}finally{setIsLoading(false);}},[learner]);
 useEffect(()=>{refresh();},[refresh]);
 const complete=useCallback(async(id:string)=>{if(!session)return;setSession(await completePracticeActivity(session,id));},[session]);
 return {session,isLoading,error,refresh,complete}; }
