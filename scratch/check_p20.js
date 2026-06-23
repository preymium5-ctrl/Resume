import fs from 'fs';
const css = fs.readFileSync('src/index.css', 'utf8');
const search = '.p-20';
const idx = css.indexOf(search);
if (idx !== -1) {
  console.log(css.slice(idx, idx + 100));
} else {
  console.log('p-20 not found');
}
