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

  // We want to find definitions of:
  // tC = , iC = , eC = , nC = , JE = , ZE = , sC = , rC = , ch = 
  // Let's search lines for: const tC=, const iC=, const eC=, const nC=, const JE=, const ZE=, const sC=, const rC=, const ch=, function tC(, function iC(, etc.
  const targets = ['tC', 'iC', 'eC', 'nC', 'JE', 'ZE', 'sC', 'rC', 'ch'];
  
  const found = {};
  lines.forEach((line, idx) => {
    targets.forEach(target => {
      const patterns = [
        `const ${target}=`,
        `let ${target}=`,
        `function ${target}(`,
        `var ${target}=`
      ];
      patterns.forEach(p => {
        if (line.includes(p) && line.length > 30) {
          if (!found[target]) found[target] = [];
          found[target].push({ index: idx, snippet: line.trim().substring(0, 1000) });
        }
      });
    });
  });

  console.log('Found component definitions:');
  Object.keys(found).forEach(t => {
    console.log(`- ${t}: ${found[t].length} matches`);
  });

  fs.writeFileSync('e:\\Resume\\components_found.json', JSON.stringify(found, null, 2), 'utf8');
  console.log('Saved component details to components_found.json');

} catch (err) {
  console.error('Error:', err);
}
