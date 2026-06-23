const fs = require('fs');

const path = 'e:\\Resume\\src\\index.css';

try {
  let content = fs.readFileSync(path, 'utf8');

  // Prepend Google Fonts import
  content = "@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');\n" + content;

  // Replace font face references with Google Fonts static woff2 links
  content = content.replace(
    /font-family:poppins-bold;src:url\(\/assets\/font3-[a-f0-9]+\.woff2\)/g,
    "font-family:poppins-bold;src:local('Poppins Bold'),local('Poppins-Bold'),url(https://fonts.gstatic.com/s/poppins/v20/pxiByp8kv8JHgFVrLCz7Z1xlFQ.woff2) format('woff2')"
  );

  content = content.replace(
    /font-family:poppins-semibold;src:url\(\/assets\/font2-[a-f0-9]+\.woff2\)/g,
    "font-family:poppins-semibold;src:local('Poppins SemiBold'),local('Poppins-SemiBold'),url(https://fonts.gstatic.com/s/poppins/v20/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2) format('woff2')"
  );

  content = content.replace(
    /font-family:poppins-black;src:url\(\/assets\/font4-[a-f0-9]+\.woff2\)/g,
    "font-family:poppins-black;src:local('Poppins ExtraBold'),local('Poppins-ExtraBold'),url(https://fonts.gstatic.com/s/poppins/v20/pxiByp8kv8JHgFVrLDD4Z1xlFQ.woff2) format('woff2')"
  );

  content = content.replace(
    /font-family:poppins-regular;src:url\(\/assets\/font1-[a-f0-9]+\.woff2\)/g,
    "font-family:poppins-regular;src:local('Poppins Regular'),local('Poppins-Regular'),url(https://fonts.gstatic.com/s/poppins/v20/pxiEyp8kv8JHgFVrJJbecmNE.woff2) format('woff2')"
  );

  fs.writeFileSync(path, content, 'utf8');
  console.log('Successfully replaced font face paths in index.css');

} catch (err) {
  console.error(err);
}
