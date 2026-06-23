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

  // We want to find statements defining image assets.
  // Vite assets are typically compiled as: const E6 = "/assets/filename-hash.png";
  // Let's search for "const E6=" or similar
  const imageVars = ['E6', 'C6', 'b6', 'P6', 'k6', 'A6', 'M6', 'O6', 'R6', 'z6', 'I6', '_6', 'N6', 'j6', 'D6', 'V6', 'F6', 'B6', 'X6', 'q6', 'Q6', 'J6', 'Z6', 'e7', 'L6'];
  
  const found = {};
  const lines = content.split(/;|\r?\n/);
  lines.forEach((line, idx) => {
    imageVars.forEach(v => {
      const p = `const ${v}=`;
      if (line.includes(p)) {
        if (!found[v]) found[v] = [];
        found[v].push({ index: idx, content: line.trim().substring(0, 300) });
      }
    });
  });

  console.log('Image variable definitions:');
  Object.keys(found).forEach(v => {
    console.log(`${v}:`, found[v][0].content);
  });

  fs.writeFileSync('e:\\Resume\\images_found.json', JSON.stringify(found, null, 2), 'utf8');

} catch (err) {
  console.error(err);
}
