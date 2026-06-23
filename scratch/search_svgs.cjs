const fs = require('fs');

const content = fs.readFileSync('dist/assets/index-BY9EwO0k.js', 'utf8');

// Find all occurrences of the word "svg" or "viewBox" or similar SVG-related strings
// to locate where custom SVG icons are defined.
let idx = 0;
const results = [];
while (true) {
  idx = content.indexOf('viewBox', idx);
  if (idx === -1) break;
  results.push(content.substring(idx - 100, idx + 200));
  idx += 7; // Length of 'viewBox'
}

console.log(`Found ${results.length} occurrences of 'viewBox'`);
results.slice(0, 30).forEach((res, i) => {
  console.log(`\nOccurrence ${i+1}:`);
  console.log(res);
});
