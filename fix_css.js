import fs from 'fs';
import path from 'path';

const cssPath = path.resolve('src/index.css');
let content = fs.readFileSync(cssPath, 'utf8');

// Replace any input:type[submit] with input[type=submit]
const target = 'input:type[submit]';
const replacement = 'input[type=submit]';

if (content.includes(target)) {
  content = content.replaceAll(target, replacement);
  fs.writeFileSync(cssPath, content, 'utf8');
  console.log('Successfully fixed CSS syntax error in index.css');
} else {
  console.log('Target string not found in index.css');
}
