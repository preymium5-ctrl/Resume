import fs from 'fs';

const css = fs.readFileSync('src/index.css', 'utf8');

const classes = ['right-content', 'project-slide', 'technologies', 'buttons', 'quote-outer-container'];
classes.forEach(cls => {
  const regex = new RegExp(`\\.right-content|\\#projects|\\#recent-projects`, 'g');
  // Let's do a wider search for selectors containing the terms
  const index = css.indexOf(cls);
  console.log(`Class "${cls}" index: ${index}`);
  if (index !== -1) {
    console.log(`Snippet: ${css.slice(Math.max(0, index - 50), Math.min(css.length, index + 250)).replace(/\s+/g, ' ')}`);
  }
});
