const fs = require('fs');

const srcPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\.system_generated\\steps\\31\\content.md';

try {
  let content = fs.readFileSync(srcPath, 'utf8');
  
  // Clean markdown frontmatter if present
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

  console.log('JS bundle size:', content.length, 'bytes');

  // Let's write a parser to extract segments of JS that contain translations or lists
  const lines = content.split(/;|\r?\n/);
  console.log('Split into', lines.length, 'statements');

  const matches = [];
  lines.forEach((line, idx) => {
    if (line.includes('jp:') || line.includes('en:') || line.includes('description:') || line.includes('title:') || line.includes('projects') || line.includes('experience')) {
      if (line.length > 50) {
        matches.push({ index: idx, content: line.trim().substring(0, 1500) });
      }
    }
  });

  console.log('Found matches:', matches.length);
  
  fs.writeFileSync('e:\\Resume\\scraped_lines.json', JSON.stringify(matches, null, 2), 'utf8');
  console.log('Saved matches to scraped_lines.json');

} catch (err) {
  console.error('Error:', err);
}
