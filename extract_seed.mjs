import fs from 'fs';

const html = fs.readFileSync('e:\\Загрузки\\Italy Property Concierge-ОК (2).html', 'utf8');
const mAsof = html.match(/ASOF\s*=\s*"([^"]+)"/);
const start = html.indexOf('const L = [');
const end = html.indexOf('];', start) + 1;
const lCode = html.slice(start + 'const L = '.length, end);
const L = eval('(' + lCode + ')');

const out = {
  asof: mAsof ? mAsof[1] : '27.12.2026',
  listings: L
};

fs.writeFileSync('c:\\Users\\skips\\OneDrive\\Desktop\\Savelead AI\\italy-catalog-updater\\catalog-data.json', JSON.stringify(out, null, 2), 'utf8');
console.log('Extracted', L.length, 'listings, asof =', out.asof);
console.log('Sample keys:', Object.keys(L[0]));
