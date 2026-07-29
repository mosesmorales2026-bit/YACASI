const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const sourcePath = path.join(
  root,
  "src/localization/translations.ts"
);
const source = fs.readFileSync(sourcePath, "utf8");
const errors = [];

function findObjectBlock(sourceText, localeName) {
  const marker = `${localeName}: {`;
  const start = sourceText.indexOf(marker);
  if (start < 0) return null;

  const braceStart = sourceText.indexOf("{", start);
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = braceStart; index < sourceText.length; index++) {
    const char = sourceText[index];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }

    if (char === "{") depth += 1;
    if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        return sourceText.slice(braceStart + 1, index);
      }
    }
  }

  return null;
}

function extractLeafKeys(block) {
  const keys = [];
  const stack = [];
  const lines = block.split("\n");

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const section = line.match(/^([A-Za-z0-9_]+):\s*{$/);
    if (section) {
      stack.push(section[1]);
      continue;
    }

    if (/^},?$/.test(line)) {
      stack.pop();
      continue;
    }

    const leaf = line.match(
      /^([A-Za-z0-9_]+):\s*"([^"\\]|\\.)*",?$/
    );
    if (leaf) {
      keys.push([...stack, leaf[1]].join("."));
    }
  }

  return keys.sort();
}

const enBlock = findObjectBlock(source, "en");
const esBlock = findObjectBlock(source, "es");

if (!enBlock) errors.push("English localization block not found.");
if (!esBlock) errors.push("Spanish localization block not found.");

if (enBlock && esBlock) {
  const enKeys = extractLeafKeys(enBlock);
  const esKeys = extractLeafKeys(esBlock);

  for (const key of enKeys) {
    if (!esKeys.includes(key)) {
      errors.push(`Missing Spanish key: ${key}`);
    }
  }

  for (const key of esKeys) {
    if (!enKeys.includes(key)) {
      errors.push(`Missing English key: ${key}`);
    }
  }

  if (!enKeys.length || !esKeys.length) {
    errors.push("Localization audit found no translation keys.");
  }
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK076_LOCALIZATION_AUDIT.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
