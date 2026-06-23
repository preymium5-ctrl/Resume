const fs = require('fs');

function searchInFile(filepath) {
  if (!fs.existsSync(filepath)) {
    console.log(`File not found: ${filepath}`);
    return;
  }
  console.log(`--- Searching in ${filepath} ---`);
  const content = fs.readFileSync(filepath, 'utf8');
  
  // Find instances of Wt, jr, mc followed by assignment
  const targets = ['Wt', 'jr', 'mc'];
  targets.forEach(target => {
    const regex = new RegExp(`\\b${target}\\s*=\\s*[^;{]+`, 'g');
    let match;
    console.log(`\nMatches for: ${target}`);
    let found = false;
    while ((match = regex.exec(content)) !== null) {
      console.log(match[0].substring(0, 1000));
      found = true;
    }
    if (!found) {
      const wordRegex = new RegExp(`\\b${target}\\b`, 'g');
      let count = 0;
      while (wordRegex.exec(content) !== null) {
        count++;
      }
      console.log(`Found ${count} occurrences of word '${target}'`);
    }
  });
}

searchInFile('dist/assets/index-BY9EwO0k.js');
searchInFile('extracted_data.txt');
