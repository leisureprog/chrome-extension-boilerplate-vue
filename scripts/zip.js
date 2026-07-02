// Упаковка собранного dist/ в extension.zip
// Запускается через `npm run zip` (после webpack build)
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const root    = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const outZip  = path.join(root, 'extension.zip');

if (!fs.existsSync(distDir)) {
  console.error('[zip] dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

// Удалить старый архив, если есть
if (fs.existsSync(outZip)) fs.unlinkSync(outZip);

const output  = fs.createWriteStream(outZip);
const archive = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => {
  const sizeKb = (archive.pointer() / 1024).toFixed(2);
  console.log(`[zip] extension.zip created (${sizeKb} KB)`);
});

archive.on('warning', (err) => {
  if (err.code === 'ENOENT') console.warn('[zip] warning:', err);
  else throw err;
});

archive.on('error', (err) => { throw err; });

archive.pipe(output);
archive.directory(distDir, false);
archive.finalize();
