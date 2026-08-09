const fs = require("fs");
const { execSync } = require("child_process");

const files = execSync("rg --files app components data", { encoding: "utf8" })
  .trim()
  .split(/\r?\n/)
  .filter((file) => /\.(jsx|js)$/.test(file));

const checks = [
  {
    pattern: /\sselected=/,
    message: "Use defaultValue/value on <select> instead of selected on <option>."
  },
  {
    pattern: /\salt\s*\/>/,
    message: "Use alt=\"\" or a real alt string, not boolean alt."
  },
  {
    pattern: /\svalue(?=\s|>)/,
    message: "Use value=\"\" or a real value string, not boolean value."
  },
  {
    pattern: /\sdefaultValue(?=\s|\/|>)/,
    message: "Use defaultValue=\"\" or defaultValue={...}, not boolean defaultValue."
  },
  {
    pattern: /dangerouslySetInnerHTML|pageHtml/,
    message: "Avoid rendering the old HTML file/string in Next components."
  }
];

const failures = [];

for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);

  lines.forEach((line, index) => {
    checks.forEach(({ pattern, message }) => {
      if (pattern.test(line)) {
        failures.push(`${file}:${index + 1}: ${message}\n  ${line.trim()}`);
      }
    });
  });
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("JSX conversion checks passed.");
