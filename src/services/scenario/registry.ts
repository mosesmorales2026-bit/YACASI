import { mission004Scenario } from "../../data/scenarios/mission004";
import { mission005Scenario } from "../../data/scenarios/mission005";
import { mission006Scenario } from "../../data/scenarios/mission006";
import { mission007Scenario } from "../../data/scenarios/mission007";
import { mission008Scenario } from "../../data/scenarios/mission008";
import { mission009Scenario } from "../../data/scenarios/mission009";
import { mission010Scenario } from "../../data/scenarios/mission010";
import { mission011Scenario } from "../../data/scenarios/mission011";
import { mission012Scenario } from "../../data/scenarios/mission012";
import { mission013Scenario } from "../../data/scenarios/mission013";
import { mission014Scenario } from "../../data/scenarios/mission014";
import { mission015Scenario } from "../../data/scenarios/mission015";
import { mission016Scenario } from "../../data/scenarios/mission016";
import { mission017Scenario } from "../../data/scenarios/mission017";
import { mission018Scenario } from "../../data/scenarios/mission018";
import { mission019Scenario } from "../../data/scenarios/mission019";
import { mission020Scenario } from "../../data/scenarios/mission020";
import { mission021Scenario } from "../../data/scenarios/mission021";
import { mission022Scenario } from "../../data/scenarios/mission022";
import { mission023Scenario } from "../../data/scenarios/mission023";
import { mission024Scenario } from "../../data/scenarios/mission024";
import { mission025Scenario } from "../../data/scenarios/mission025";
import { mission026Scenario } from "../../data/scenarios/mission026";
import { mission027Scenario } from "../../data/scenarios/mission027";
import { mission028Scenario } from "../../data/scenarios/mission028";
import { mission029Scenario } from "../../data/scenarios/mission029";
import { mission030Scenario } from "../../data/scenarios/mission030";
import { mission035Scenario } from "../../data/scenarios/mission035";
import { mission036Scenario } from "../../data/scenarios/mission036";
import { mission037Scenario } from "../../data/scenarios/mission037";
import { mission038Scenario } from "../../data/scenarios/mission038";
import { mission039Scenario } from "../../data/scenarios/mission039";
import { mission040Scenario } from "../../data/scenarios/mission040";
import { mission041Scenario } from "../../data/scenarios/mission041";
import { mission042Scenario } from "../../data/scenarios/mission042";
import { mission043Scenario } from "../../data/scenarios/mission043";
import { mission044Scenario } from "../../data/scenarios/mission044";
import { mission045Scenario } from "../../data/scenarios/mission045";
import { mission046Scenario } from "../../data/scenarios/mission046";
import { mission047Scenario } from "../../data/scenarios/mission047";
import { mission048Scenario } from "../../data/scenarios/mission048";
import { mission049Scenario } from "../../data/scenarios/mission049";
import { mission050Scenario } from "../../data/scenarios/mission050";
import { mission051Scenario } from "../../data/scenarios/mission051";
import { mission052Scenario } from "../../data/scenarios/mission052";
import { mission053Scenario } from "../../data/scenarios/mission053";
import { mission054Scenario } from "../../data/scenarios/mission054";
import { mission055Scenario } from "../../data/scenarios/mission055";
import { mission056Scenario } from "../../data/scenarios/mission056";
import { mission057Scenario } from "../../data/scenarios/mission057";
import { mission058Scenario } from "../../data/scenarios/mission058";
import { mission059Scenario } from "../../data/scenarios/mission059";
import { mission060Scenario } from "../../data/scenarios/mission060";
import { mission061Scenario } from "../../data/scenarios/mission061";
import { mission062Scenario } from "../../data/scenarios/mission062";
import { mission063Scenario } from "../../data/scenarios/mission063";
import { mission064Scenario } from "../../data/scenarios/mission064";
import { mission065Scenario } from "../../data/scenarios/mission065";
import { mission066Scenario } from "../../data/scenarios/mission066";
import { mission067Scenario } from "../../data/scenarios/mission067";
import { mission068Scenario } from "../../data/scenarios/mission068";
import { mission069Scenario } from "../../data/scenarios/mission069";
import { mission070Scenario } from "../../data/scenarios/mission070";
import { mission034Scenario } from "../../data/scenarios/mission034";
import { mission033Scenario } from "../../data/scenarios/mission033";
import { mission032Scenario } from "../../data/scenarios/mission032";
import { mission031Scenario } from "../../data/scenarios/mission031";
import { ScenarioDefinition } from "./types";

const scenarioRegistry: Record<string, ScenarioDefinition> = {
  "004": mission004Scenario,
  "005": mission005Scenario,
  "006": mission006Scenario,
  "007": mission007Scenario,
  "008": mission008Scenario,
  "009": mission009Scenario,
  "010": mission010Scenario,
  "011": mission011Scenario,
  "012": mission012Scenario,
  "013": mission013Scenario,
  "014": mission014Scenario,
  "015": mission015Scenario,
  "016": mission016Scenario,
  "017": mission017Scenario,
  "018": mission018Scenario,
  "019": mission019Scenario,
  "020": mission020Scenario,
  "021": mission021Scenario,
  "022": mission022Scenario,
  "023": mission023Scenario,
  "024": mission024Scenario,
  "025": mission025Scenario,
  "026": mission026Scenario,
  "027": mission027Scenario,
  "028": mission028Scenario,
  "029": mission029Scenario,
  "030": mission030Scenario,
  "031": mission031Scenario,
  "032": mission032Scenario,
  "033": mission033Scenario,
  "034": mission034Scenario,
  "035": mission035Scenario,
  "036": mission036Scenario,
  "037": mission037Scenario,
  "038": mission038Scenario,
  "039": mission039Scenario,
  "040": mission040Scenario,
  "041": mission041Scenario,
  "042": mission042Scenario,
  "043": mission043Scenario,
  "044": mission044Scenario,
  "045": mission045Scenario,
  "046": mission046Scenario,
  "047": mission047Scenario,
  "048": mission048Scenario,
  "049": mission049Scenario,
  "050": mission050Scenario,
  "051": mission051Scenario,
  "052": mission052Scenario,
  "053": mission053Scenario,
  "054": mission054Scenario,
  "055": mission055Scenario,
  "056": mission056Scenario,
  "057": mission057Scenario,
  "058": mission058Scenario,
  "059": mission059Scenario,
  "060": mission060Scenario,
  "061": mission061Scenario,
  "062": mission062Scenario,
  "063": mission063Scenario,
  "064": mission064Scenario,
  "065": mission065Scenario,
  "066": mission066Scenario,
  "067": mission067Scenario,
  "068": mission068Scenario,
  "069": mission069Scenario,
  "070": mission070Scenario,
};

export function getScenarioByMissionId(missionId: string) {
  return scenarioRegistry[missionId.slice(0, 3)];
}

export function hasScenarioForMission(missionId: string) {
  return Boolean(getScenarioByMissionId(missionId));
}

export function registeredScenarioIds() {
  return Object.keys(scenarioRegistry).sort();
}
