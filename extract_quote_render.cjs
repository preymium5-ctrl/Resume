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

  // Split content by semicolon to find components
  const statements = content.split(/;|\r?\n/);
  console.log('Statements length:', statements.length);

  // Let's search from the end of the file for the React component default export
  // Typically: export { componentName as default }
  const lastIndex = statements.length - 1;
  let matches = [];
  for (let i = lastIndex - 20; i <= lastIndex; i++) {
    if (statements[i]) {
      matches.push({ index: i, text: statements[i].trim() });
    }
  }

  matches.forEach(m => {
    console.log(`[Statement ${m.index}]:`, m.text.substring(0, 1000));
  });

} catch (err) {
  console.error(err);
}
