// /guide/ 記事のアイキャッチ（画像生成で作った実写風の写真）を置く。
// 使い方: node scripts/place-guide-eyecatch.mjs <slug> <生成した画像.png> ["imageAlt の文"]
//   → public/guide/<slug>/eyecatch.webp（1200x630・WebP・300KB以下）を書き出し、
//     frontmatter に image を、3つ目の引数があれば imageAlt も書き込む。
// 画像の文字（記事の題材の短い言葉と「motytools」）は生成時に入れる。ここで文字を載せる加工はしない。
// ローカルで実行して出力をコミットする（ビルドの中では作らない）。検品は scripts/check-guide-images.mjs。
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [slug, src, alt] = process.argv.slice(2);
if (!slug || !src) { console.error('使い方: node scripts/place-guide-eyecatch.mjs <slug> <画像> ["imageAlt"]'); process.exit(1); }
const md = path.join('src/content/guide', `${slug}.md`);
if (!existsSync(md)) { console.error(`記事がありません: ${md}`); process.exit(1); }
const outDir = path.join('public', 'guide', slug);
mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, 'eyecatch.webp');
const LIMIT = 300 * 1024;
let ok = false;
for (const q of [80, 74, 68, 62]) {
  await sharp(src).resize(1200, 630, { fit: 'cover', position: 'centre' }).webp({ quality: q, effort: 6 }).toFile(out);
  if (statSync(out).size <= LIMIT) { console.log(`${out}  ${statSync(out).size} bytes (quality ${q})`); ok = true; break; }
}
if (!ok) { console.error(`${out}: 300KB以下にできませんでした`); process.exit(1); }

const raw = readFileSync(md, 'utf8');
const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
if (!m) { console.error(`frontmatter が読めません: ${md}`); process.exit(1); }
let next = m[1];
const set = (k, v) => {
  const line = `${k}: ${JSON.stringify(v)}`;
  const re = new RegExp(`^${k}:.*$`, 'm');
  next = re.test(next) ? next.replace(re, line) : `${next}\n${line}`;
};
if (!/^image:/m.test(next)) set('image', `/guide/${slug}/eyecatch.webp`);
if (alt) set('imageAlt', alt);
// 本文（2つ目の --- より後ろ）は1字も変えない
if (next !== m[1]) writeFileSync(md, `---\n${next}\n---\n` + raw.slice(m[0].length));
if (!/^imageAlt:/m.test(next)) console.log('frontmatter に imageAlt（画像に写るものと文字を説明する文）を書くこと');
