// Copy the supplied source-derived icon sizes verbatim. This script does not redraw or resize artwork.
const fs = require('fs');
const path = require('path');
const source = path.join(__dirname, '..', 'src', 'assets', 'brand');
const out = path.join(__dirname, '..', 'src', 'app', 'icons');
const jobs = [
  ['icon_16.png', 'icon-lc-v3-16.png'],
  ['icon_32.png', 'icon-lc-v3-32.png'],
  ['icon_48.png', 'icon-lc-v3-48.png'],
  ['icon_180.png', 'apple-touch-icon-lc-v3.png'],
  ['icon_192.png', 'icon-lc-v3-192.png'],
  ['icon_512.png', 'icon-lc-v3-512.png'],
];
for (const [src, dest] of jobs) fs.copyFileSync(path.join(source, src), path.join(out, dest));
console.log('Copied verified Loose Change Depot icon pixels.');
