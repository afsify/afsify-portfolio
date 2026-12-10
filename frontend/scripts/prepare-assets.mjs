import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Default refresh is brand-only. Existing approved artwork is never overwritten.
// Use --preview to generate a complete review set under ignored artifacts/.
const preview = process.argv.includes('--preview');
const photosOnly = process.argv.includes('--photos-only');
if (process.argv.includes('--social-preview')) {
  const output = path.join(root, 'artifacts/upgrade/social-preview.png');
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, await socialPreview(await fs.readFile(path.join(root, 'assets/brand/afsify-logo-original.png'))));
  console.log('Review candidate: artifacts/upgrade/social-preview.png');
} else if (photosOnly) {
  const approved = JSON.parse(await fs.readFile(path.join(root, 'scripts/approved-assets.json'), 'utf8'));
  const crypto = await import('node:crypto');
  for (const asset of approved.assets.filter((item) => item.file.includes('/images/'))) {
    const bytes = await fs.readFile(path.join(root, asset.file));
    if (crypto.createHash('sha256').update(bytes).digest('hex') !== asset.sha256) throw Error(`Photo changed: ${asset.file}`);
  }
  console.log('Approved photographs verified. Photo regeneration requires an explicitly reviewed source update; no files changed.');
} else {
  const original = path.join(root, 'assets/brand/afsify-logo-original.png');
  const source = await fs.readFile(original);
  const meta = await sharp(source).metadata();
  if (meta.format !== 'png' || meta.width !== meta.height) throw Error('Expected approved square AFS original PNG');
  const output = preview ? path.join(root, 'artifacts/v2/brand-preview') : root;
  async function save(relative, bytes) {
    const target = path.join(output, relative);
    await fs.mkdir(path.dirname(target), { recursive: true });
    try { await fs.writeFile(target, bytes, { flag: 'wx' }); console.log(`Created ${relative}`); }
    catch (error) { if (error.code !== 'EEXIST') throw error; console.log(`Preserved ${relative}`); }
  }
  const icon = async (size) => sharp(source).resize(size, size).png().toBuffer();
  await save('public/images/brand/afs-mark.webp', await sharp(source).resize(200, 200).webp({ quality: 92 }).toBuffer());
  await save('src/app/icon.png', await icon(512));
  await save('src/app/apple-icon.png', await sharp(source).resize(180, 180).flatten({ background: '#111315' }).png().toBuffer());
  const sizes = [16, 32, 48, 64];
  const frames = await Promise.all(sizes.map(icon));
  const header = Buffer.alloc(6 + sizes.length * 16); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  frames.forEach((frame, i) => { const entry = 6 + i * 16; header[entry] = sizes[i]; header[entry + 1] = sizes[i]; header.writeUInt16LE(1, entry + 4); header.writeUInt16LE(32, entry + 6); header.writeUInt32LE(frame.length, entry + 8); header.writeUInt32LE(offset, entry + 12); offset += frame.length; });
  await save('src/app/favicon.ico', Buffer.concat([header, ...frames]));
  await save('public/images/brand/social-preview.png', await socialPreview(source));
  console.log('AFS-origin refresh complete. Existing artwork, photos and resumes preserved.');
}

async function socialPreview(source) {
  const artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Arial, sans-serif">
    <rect width="1200" height="630" fill="#141719"/>
    <path d="M72 140H1128 M72 490H1128" stroke="#444b50"/>
    <g fill="#bfc8ce" font-size="20" letter-spacing="3">
      <text x="166" y="94">AFSIFY / DEVELOPER PORTFOLIO</text>
    </g>
    <text x="68" y="282" font-size="92" font-weight="bold" letter-spacing="-4" fill="#f4f4f1">Muhammed Afsal TP</text>
    <text x="72" y="363" font-size="48" letter-spacing="-1" fill="#e4e8eb">Frontend &amp; Full Stack Developer</text>
    <text x="74" y="426" font-size="25" fill="#bfc8ce">Professional React experience · Independent full-stack engineering</text>
    <text x="72" y="537" font-size="22" fill="#e4e8eb">React · TypeScript · Next.js · Node.js · PostgreSQL</text>
    <text x="72" y="579" font-size="20" fill="#bfc8ce">Calicut, Kerala · India</text>
    <text x="1128" y="579" text-anchor="end" font-size="26" font-weight="bold" fill="#f4f4f1">afsify.com</text>
  </svg>`;
  const logo = await sharp(source).resize(78, 78).png().toBuffer();
  return sharp(Buffer.from(artwork)).composite([{ input: logo, top: 47, left: 68 }]).png().toBuffer();
}
