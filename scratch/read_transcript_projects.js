import fs from 'fs';
import path from 'path';

const logFile = 'C:/Users/Rockz/.gemini/antigravity-ide/brain/927b5ca2-47eb-49f5-a972-e7d9c1ce52f0/.system_generated/logs/transcript.jsonl';

if (!fs.existsSync(logFile)) {
  console.error('Log file does not exist at:', logFile);
  process.exit(1);
}

const lines = fs.readFileSync(logFile, 'utf8').split('\n');
console.log(`Total log lines: ${lines.length}`);

// We want to find steps where "replace_file_content" or "write_to_file" touched Projects.jsx, or search for "renderProjectSlide" in previous messages
let found = 0;
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i].trim();
  if (!line) continue;
  try {
    const step = JSON.parse(line);
    const content = JSON.stringify(step);
    if (content.includes('Projects.jsx') && content.includes('renderProjectSlide')) {
      console.log(`\n=== Found Match in Step ${step.step_index || i} (Type: ${step.type}) ===`);
      // Print some of the content or search for the component code
      const codeStart = content.indexOf('export default function Projects');
      if (codeStart !== -1) {
        console.log(content.slice(codeStart, codeStart + 1500));
        found++;
        if (found >= 2) break;
      }
    }
  } catch (e) {
    // ignore parse error
  }
}
