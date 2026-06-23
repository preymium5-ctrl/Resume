const fs = require('fs');

const srcPath = 'C:\\Users\\Rockz\\.gemini\\antigravity-ide\\brain\\30dc61ab-a456-4ae9-a4a7-dd6b2baff1d7\\.system_generated\\steps\\31\\content.md';

try {
  const content = fs.readFileSync(srcPath, 'utf8');
  
  // Find email addresses
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = content.match(emailRegex) || [];
  console.log('Emails found:', emails);

  // Find github URLs
  const githubRegex = /github\.com\/[a-zA-Z0-9_-]+/g;
  const githubs = content.match(githubRegex) || [];
  console.log('GitHub profiles found:', [...new Set(githubs)]);

  // Let's print out what `bC` and `PC` are set to in other statements if they are modified.
  // Wait, let's search for "bC=" or "PC="
  const lines = content.split(/;|\r?\n/);
  lines.forEach((line, idx) => {
    if (line.includes('bC=') || line.includes('PC=')) {
      console.log(`Line ${idx}: ${line.trim().substring(0, 500)}`);
    }
  });

} catch (err) {
  console.error(err);
}
