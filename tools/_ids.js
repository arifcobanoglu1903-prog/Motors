const fs = require('fs');
const s = fs.readFileSync('js/app.js', 'utf8');
const ids = [...s.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
console.log(ids.join('\n'));
console.log('---COUNT---', ids.length);
