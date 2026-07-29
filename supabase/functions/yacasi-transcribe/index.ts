/// <reference lib="deno.ns" />
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(request)=>{
  if(request.method==="OPTIONS") return new Response("ok",{headers:cors});
  if(request.method!=="POST") return json({error:"Method not allowed"},405);
  try{
    const form=await request.formData(); const file=form.get("file"); const language=form.get("language");
    if(!(file instanceof File)) return json({error:"Audio file is required"},400);
    if(file.size>12*1024*1024) return json({error:"Audio file is too large"},413);
    const provider=(Deno.env.get("YACASI_TRANSCRIPTION_PROVIDER")||"openai").toLowerCase();
    if(provider!=="openai") throw new Error(`Unsupported transcription provider: ${provider}`);
    const apiKey=Deno.env.get("OPENAI_API_KEY"); if(!apiKey) throw new Error("OPENAI_API_KEY is not configured");
    const model=Deno.env.get("YACASI_TRANSCRIPTION_MODEL")||"gpt-4o-mini-transcribe";
    const upstream=new FormData(); upstream.append("file",file,file.name||"yacasi-recording.m4a"); upstream.append("model",model); if(typeof language==="string"&&language) upstream.append("language",language);
    const response=await fetch("https://api.openai.com/v1/audio/transcriptions",{method:"POST",headers:{Authorization:`Bearer ${apiKey}`},body:upstream});
    if(!response.ok) throw new Error(`Provider error (${response.status}): ${await response.text()}`);
    const payload=await response.json(); if(!payload.text) throw new Error("Provider returned no transcription");
    return json({text:payload.text.trim(),source:"ai",provider:"openai",model});
  }catch(error){console.error(error);return json({error:error instanceof Error?error.message:"Unknown transcription error"},500);}
});
