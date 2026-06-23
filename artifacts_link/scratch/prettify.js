const fs = require('fs');
const path = require('path');

const srcPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\.system_generated\\steps\\31\\content.md';
const destPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\scratch\\prettified_js.js';

try {
  let content = fs.readFileSync(srcPath, 'utf8');
  
  // Find where the JS code starts (after the --- markdown metadata separator)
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

  // Prettify basic javascript by inserting newlines after semicolons and brackets
  // (This is simple formatting just to prevent single-line grep issues)
  let prettified = content
    .replace(/;/g, ';\n')
    .replace(/{/g, '{\n')
    .replace(/}/g, '\n}\n');

  fs.writeFileSync(destPath, prettified, 'utf8');
  console.log('Prettified JS saved to ' + destPath);

  // Let's also search for interesting strings in the raw content
  const matches = [];
  const regex = /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const str = match[0];
    if (str.length > 15 && (str.toLowerCase().includes('sato') || str.toLowerCase().includes('adaline') || str.toLowerCase().includes('tunnel') || str.toLowerCase().includes('experience') || str.toLowerCase().includes('engineer'))) {
      matches.push(str);
    }
  }

  console.log(`Found ${matches.length} matching string literals:`);
  matches.slice(0, 50).forEach((m, i) => {
    console.log(`${i + 1}: ${m.substring(0, 100)}${m.length > 100 ? '...' : ''}`);
  });

} catch (err) {
  console.error('Error:', err);
}
