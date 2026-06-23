const fs = require('fs');

const srcPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\.system_generated\\steps\\27\\content.md';
const destPath = 'e:\\Resume\\src\\index.css';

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

  fs.writeFileSync(destPath, content, 'utf8');
  console.log('Successfully copied CSS bundle to ' + destPath);

} catch (err) {
  console.error(err);
}
