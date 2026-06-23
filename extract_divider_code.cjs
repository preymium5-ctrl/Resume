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

  const lines = content.split(/;|\r?\n/);
  console.log('Split into', lines.length, 'statements');

  // Statements we are interested in are around 3495 to 3512
  const startIndex = 3495;
  const endIndex = 3512;
  
  let output = '';
  for (let i = startIndex; i <= endIndex; i++) {
    if (lines[i]) {
      output += `\n\n// --- STATEMENT ${i} ---\n`;
      output += lines[i].trim();
    }
  }

  fs.writeFileSync('e:\\Resume\\divider_components.txt', output, 'utf8');
  console.log('Saved statements 3495 to 3512 to e:\\Resume\\divider_components.txt');

} catch (err) {
  console.error('Error:', err);
}
