const fs = require('fs');

const srcPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\.system_generated\\steps\\31\\content.md';

try {
  let content = fs.readFileSync(srcPath, 'utf8');
  
  // Clean markdown frontmatter
  const separator = '---\r\n';
  const sepIndex = content.indexOf(separator);
  if (sepIndex !== -1) {
    content = content.substring(sepIndex + separator.length);
  } else {
    const sepLf = '---\n';
    const sepLfIndex = content.indexOf(sepLf);
    if (sepLfIndex !== -1) {
      content = content.substring(sepLfIndex + sepLf.length);
    }
  }

  // Find all matches for PC
  const pcRegex = /\bPC\b/g;
  let pcCount = 0;
  let match;
  console.log('Searching for references to PC:');
  while ((match = pcRegex.exec(content)) !== null) {
    pcCount++;
    const start = Math.max(0, match.index - 50);
    const end = Math.min(content.length, match.index + 50);
    console.log(`Match ${pcCount} at index ${match.index}: ...${content.substring(start, end).replace(/\r?\n/g, ' ')}...`);
  }

  // Find all matches for bC
  const bcRegex = /\bbC\b/g;
  let bcCount = 0;
  console.log('Searching for references to bC:');
  while ((match = bcRegex.exec(content)) !== null) {
    bcCount++;
    const start = Math.max(0, match.index - 50);
    const end = Math.min(content.length, match.index + 50);
    console.log(`Match ${bcCount} at index ${match.index}: ...${content.substring(start, end).replace(/\r?\n/g, ' ')}...`);
  }

} catch (err) {
  console.error(err);
}
