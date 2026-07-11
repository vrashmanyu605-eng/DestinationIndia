/**
 * Destination India — photography pipeline.
 *
 * Reads the curated selection from the raw archive in src/assets and emits
 * web-optimised, colour-corrected JPEGs into src/assets/web (bundled by Vite)
 * plus the Open Graph card in public/.
 *
 * Run: node scripts/optimize-images.mjs
 */
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const assets = path.join(root, 'src', 'assets')
const outDir = path.join(assets, 'web')
const publicDir = path.join(root, 'public')

// slug → { src, width } — widths chosen for their largest rendered size.
const selection = {
  'hero-palace-lake': { src: 'for Jai - Palaces in Odisha 2015/Auli_20150204-1.jpg', width: 2400 },
  'palace-through-forest': { src: 'for Jai - Palaces in Odisha 2015/Gajlaxmi_20150129-1.jpg', width: 1600 },
  'veranda-reading': { src: 'for Jai - Palaces in Odisha 2015/Gajlaxmi_20150129-3.jpg', width: 1600 },
  'dhenkanal-gate': { src: 'for Jai - Palaces in Odisha 2015/Dhenkanal_20150131-1.jpg', width: 1600 },
  'heritage-veranda': { src: 'for Jai - Palaces in Odisha 2015/Dhenkanal_20150131-4.jpg', width: 1600 },
  'stone-palace': { src: 'for Jai - Palaces in Odisha 2015/Chaudwar_20150203_1.jpg', width: 1600 },
  'parikud-gate': { src: 'for Jai - Palaces in Odisha 2015/Parikud_20150206-1.jpg', width: 1600 },
  'hosts-painted-room': { src: 'for Jai - Palaces in Odisha 2015/Auli_20150205-3.jpg', width: 1600 },
  'village-mother': { src: 'for Leon - Trip pictures 2015/20150208-DSC01411.jpg', width: 1600 },
  'village-afternoon': { src: 'for Leon - Trip pictures 2015/20150208-DSC01432.jpg', width: 1600 },
  'village-elder': { src: 'for Leon - Trip pictures 2015/20150208-DSC01445.jpg', width: 1200 },
  'morning-fire': { src: 'for Jitu - Trip pictures 2015/20150203-DSC00920.jpg', width: 1600 },
  'folk-dancers': { src: 'for Sunny - Trip pictures 2015/20150217-P1010443.jpg', width: 1200 },
  'evening-toast': { src: 'for Jai_Babbu - Trip pictures 2015/20150212-P1000804.jpg', width: 1000 },
  'home-gathering': { src: 'IMG_2899.JPG', width: 1200 },
}

await mkdir(outDir, { recursive: true })

for (const [slug, { src, width }] of Object.entries(selection)) {
  const input = path.join(assets, src)
  const out = path.join(outDir, `${slug}.jpg`)
  await sharp(input)
    .rotate() // respect EXIF orientation
    .resize({ width, withoutEnlargement: true })
    // gentle lift: normalise exposure a touch, keep colours honest
    .modulate({ saturation: 1.06 })
    .sharpen({ sigma: 0.8 })
    .jpeg({ quality: 78, progressive: true, mozjpeg: true })
    .toFile(out)
  const { size } = await sharp(out).metadata().then(async (m) => ({ size: m.size ?? 0 }))
  console.log(`${slug}.jpg  ${width}w  ${(size / 1024).toFixed(0)}kB`)
}

// Open Graph card — 1200×630 crop of the hero.
await sharp(path.join(assets, selection['hero-palace-lake'].src))
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'entropy' })
  .modulate({ saturation: 1.06 })
  .jpeg({ quality: 80, progressive: true, mozjpeg: true })
  .toFile(path.join(publicDir, 'og-image.jpg'))
console.log('og-image.jpg  1200×630')
