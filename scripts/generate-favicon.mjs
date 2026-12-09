import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const logo = readFileSync(resolve(root, 'src/assets/images/brand/new_logo.png'));
const faviconDir = resolve(root, 'public/favicon');

writeFileSync(resolve(faviconDir, 'favicon.png'), logo);

const b64 = logo.toString('base64');
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="Meleji Homestays">
  <image width="32" height="32" href="data:image/png;base64,${b64}" preserveAspectRatio="xMidYMid meet"/>
</svg>
`;

writeFileSync(resolve(faviconDir, 'favicon.svg'), svg);
console.log('Wrote public/favicon/favicon.png and favicon.svg');