const fs = require('fs');

const srcPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\.system_generated\\steps\\179\\content.md';

try {
  let content = fs.readFileSync(srcPath, 'utf8');
  
  // Clean markdown frontmatter
  const separator = '---\r\n';
  const sepIndex = content.indexOf(separator);
  if (sepIndex !== -1) {
    content = content.substring(sepIndex + separator.length);
  }

  const statements = content.split(/;|\r?\n/);
  console.log('Statements length:', statements.length);

  // We want to print statements 840 to 847 in full
  const startIndex = 840;
  const endIndex = 847;
  
  let output = '';
  for (let i = startIndex; i <= endIndex; i++) {
    if (statements[i]) {
      output += `\n\n// --- STATEMENT ${i} ---\n`;
      output += statements[i].trim();
    }
  }

  fs.writeFileSync('e:\\Resume\\quote_render_full.txt', output, 'utf8');
  console.log('Saved statements 840 to 847 to e:\\Resume\\quote_render_full.txt');

} catch (err) {
  console.error(err);
}
