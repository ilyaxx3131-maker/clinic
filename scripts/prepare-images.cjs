const sharp = require('sharp');
const path = require('path');
const source = "C:/Users/Green/Desktop/kl'n'k";
const images = {
  'reception': 'DSCF6020 (1).JPG',
  'kids-room': 'DSCF6026.JPG',
  'kids-entry': 'DSCF6024.JPG',
  'equipment': 'DSCF6081.JPG',
  'treatment': 'DSCF6064.JPG',
  'detail': 'DSCF6075.JPG',
  'suite': 'DSCF6078.JPG',
  'room': 'DSCF6057.JPG',
};
Promise.all(Object.entries(images).map(async ([name, file]) => {
  await sharp(path.join(source, file)).rotate().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 84 }).toFile(`public/images/${name}.webp`);
  console.log(`${name}.webp`);
})).catch(error => { console.error(error); process.exitCode = 1; });
