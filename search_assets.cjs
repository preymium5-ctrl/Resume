const fs = require('fs');

const srcPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\.system_generated\\steps\\31\\content.md';

try {
  let content = fs.readFileSync(srcPath, 'utf8');
  
  // Clean markdown frontmatter
  const separator = '---\r\n';
  const sepIndex = content.indexOf(separator);
  if (sepIndex !== -1) {
    content = content.substring(sepIndex + separator.length);
  }

  // Regex to find asset paths like "/assets/..."
  const assetRegex = /"\/assets\/[^"]+"|'\/assets\/[^']+'/g;
  const matches = content.match(assetRegex) || [];
  console.log('Asset paths found:', [...new Set(matches)]);

  // Let's print out declarations of E6, C6, etc. by searching for their occurrences
  const targets = ['E6', 'C6', 'b6', 'P6', 'k6', 'A6', 'M6', 'O6', 'R6', 'z6', 'I6', '_6', 'N6', 'j6', 'D6', 'V6', 'F6', 'B6', 'X6', 'q6', 'Q6', 'J6', 'Z6', 'e7', 'L6'];
  targets.forEach(v => {
    // Search for pattern: v = "..."
    const re = new RegExp(`\\b${v}\\s*=\\s*(["'])/assets/.*?\\1`, 'g');
    const m = content.match(re);
    if (m) {
      console.log(`Found ${v} definition:`, m);
    }
  });

  // Let's search around statement 2481 and print it out to see if the images are mapped
  // e.g. image:E6
  const lines = content.split(/;|\r?\n/);
  console.log('Line 2481 containing projects:');
  console.log(lines[2481].substring(0, 1000));

} catch (err) {
  console.error(err);
}
