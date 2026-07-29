const fs=require("fs"), path=require("path");
const root=path.resolve(__dirname,"..");
const catalog=fs.readFileSync(path.join(root,"src/data/missions/catalog.ts"),"utf8");
const registry=fs.readFileSync(path.join(root,"src/services/scenario/registry.ts"),"utf8");
const errors=[], implementations={};

for(let n=1;n<=70;n++){
  const id=String(n).padStart(3,"0");
  const scenario=path.join(root,`src/data/scenarios/mission${id}.ts`);
  const missionData=path.join(root,`src/data/missions/mission${id}.ts`);
  const conversation=path.join(root,`src/services/conversation/mission${id}.ts`);
  const exists=[scenario,missionData,conversation].some(fs.existsSync);
  const registered=n<=3 ? fs.existsSync(conversation) : registry.includes(`"${id}": mission${id}Scenario`);
  const es=(catalog.match(new RegExp(`id: "${id}-es"`,"g"))||[]).length;
  const en=(catalog.match(new RegExp(`id: "${id}-en"`,"g"))||[]).length;
  if(!exists) errors.push(`Missing implementation for ${id}`);
  if(!registered) errors.push(`Mission ${id} is not connected`);
  if(es!==1) errors.push(`Expected one ${id}-es; found ${es}`);
  if(en!==1) errors.push(`Expected one ${id}-en; found ${en}`);
  if(fs.existsSync(scenario)){
    const s=fs.readFileSync(scenario,"utf8");
    if(!s.includes("objectiveIds")) errors.push(`Mission ${id} lacks objectives`);
    if(s.split("{").length!==s.split("}").length) errors.push(`Mission ${id} has unbalanced braces`);
  }
  implementations[id]=fs.existsSync(scenario)?"scenario-template":fs.existsSync(conversation)?"legacy-conversation-engine":"legacy-mission-data";
}
const report={passed:errors.length===0,checkedMissions:70,errors,implementations,generatedAt:new Date().toISOString()};
fs.writeFileSync(path.join(root,"docs/CURRICULUM_AUDIT_RESULT.json"),JSON.stringify(report,null,2));
console.log(JSON.stringify({passed:report.passed,checkedMissions:70,errorCount:errors.length},null,2));
if(errors.length) process.exit(1);
