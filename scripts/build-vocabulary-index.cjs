const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const dictionaryPath = path.join(root, "src/data/vocabulary/masterDictionary.json");
const scenarioDir = path.join(root, "src/data/scenarios");
const dictionary = JSON.parse(fs.readFileSync(dictionaryPath, "utf8"));

const tagKeywords = {
  government: ["license","registration","document","address","fee","renewal"],
  school: ["teacher","enrollment","school","attendance","child"],
  advanced: ["conflict","agreement","boundary","negotiation","deadline"],
  banking: ["payment","bill","fee","bank"],
  medical: ["appointment","prescription","insurance","emergency"],
  learning: ["achievement","progress","review"]
};

for (const entry of dictionary) {
  const missionIds = new Set(entry.missionIds || []);
  for (let n = 4; n <= 70; n += 1) {
    const id = String(n).padStart(3, "0");
    const file = path.join(scenarioDir, `mission${id}.ts`);
    if (!fs.existsSync(file)) continue;
    const source = fs.readFileSync(file, "utf8").toLocaleLowerCase();
    const keywords = new Set([
      entry.term.toLocaleLowerCase(),
      entry.translation.toLocaleLowerCase(),
      ...entry.tags.flatMap((tag) => tagKeywords[tag] || [])
    ]);
    if ([...keywords].some((keyword) => keyword && source.includes(keyword))) {
      missionIds.add(id);
    }
  }
  entry.missionIds = [...missionIds].sort();
}

fs.writeFileSync(dictionaryPath, JSON.stringify(dictionary, null, 2));
console.log(JSON.stringify({ entries: dictionary.length, indexed: true }, null, 2));
