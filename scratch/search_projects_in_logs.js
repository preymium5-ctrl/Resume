import fs from 'fs';

const logFile = 'C:/Users/Rockz/.gemini/antigravity-ide/brain/927b5ca2-47eb-49f5-a972-e7d9c1ce52f0/.system_generated/logs/transcript.jsonl';

const text = fs.readFileSync(logFile, 'utf8');
const lines = text.split('\n');

lines.forEach((line, idx) => {
  if (line.includes('Projects.jsx')) {
    console.log(`Line ${idx + 1} (Step ${line.slice(0, 100).match(/"step_index":(\d+)/)?.[1]}): type=${line.slice(0, 200).match(/"type":"([^"]+)"/)?.[1]}`);
  }
});
