import { resolveWorldDirection, missionPractice, recallChoice } from "../learning";
import { encounters, worldDirection } from "../worldModel";
import type { StoryDestination } from "../worldModel";

test("an explicit onboarding choice wins over a stale saved profile",()=>{
  expect(resolveWorldDirection("en", "es", worldDirection("es","en"))).toEqual({native:"en",learning:"es"});
  expect(resolveWorldDirection(undefined, undefined, worldDirection("es","en"))).toEqual({native:"es",learning:"en"});
});
test("the café only completes from recall in the selected language",()=>{
  expect(missionPractice("cafe",0)).toBeUndefined();
  expect(missionPractice("cafe",1)).toBeDefined();
  expect(recallChoice("cafe",1,"es","To go, please.")).toBeUndefined();
  expect(recallChoice("cafe",1,"es","Para llevar, por favor.")).toBe(0);
  expect(recallChoice("cafe",1,"es","No es para llevar.")).toBeUndefined();
  expect(recallChoice("cafe",1,"en","Para llevar")).toBeUndefined();
  expect(recallChoice("cafe",1,"en","Takeaway, please.")).toBe(0);
});
test("every encounter tests its final outcome and models a valid reply in both directions",()=>{
  for(const destination of Object.keys(encounters) as StoryDestination[]){
    const step=encounters[destination].scenes.length-1;
    const prompt=missionPractice(destination,step);
    expect(prompt).toBeDefined();
    for(const target of ["en","es"] as const){
      const choices=encounters[destination].scenes[step].choices;
      const index=choices.findIndex(choice=>choice.advances);
      expect(recallChoice(destination,step,target,choices[index].line[target])).toBe(index);
      expect(recallChoice(destination,step,target,choices[index].line[target==="en"?"es":"en"])).toBeUndefined();
      expect(recallChoice(destination,step,target,choices.find(choice=>!choice.advances)!.line[target])).toBeUndefined();
    }
  }
});

test("only a final recognized transcript can advance a speaking turn",()=>{
  const { spokenReply } = require("../learning") as typeof import("../learning");
  expect(spokenReply("cafe",1,"es",false,[{transcript:"Para llevar"}])).toBeUndefined();
  expect(spokenReply("cafe",1,"es",true,[{transcript:"To go"},{transcript:"Para llevar"}])).toEqual({heard:"To go",index:undefined});
  expect(spokenReply("cafe",1,"es",true,[{transcript:" Para llevar "}])).toEqual({heard:"Para llevar",index:0});
  expect(spokenReply("cafe",1,"en",true,[])).toBeUndefined();
});
