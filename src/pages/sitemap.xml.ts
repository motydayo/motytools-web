import type { APIRoute } from 'astro';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { SITE } from '../config';
import { TOOLS } from '../data/tools';
import { APPS } from '../data/apps';
import { UPCOMING_APPS } from '../data/upcoming-apps';
import { getGuides, updatedOf, isoDate } from '../lib/guide';
import { BOOKS } from '../data/zukan';

// 新ツールはレジストリ（src/data/tools.ts）、アプリは src/data/apps.ts、記事は src/content/guide/ から自動で載る。
// 旧静的ページ（public/ 配下）はここに手動で列挙する。lastmod はそのファイルの最終コミット日。
const LEGACY_PATHS = [
  '/buzzmeter/',
  '/buzzmeter/ranking/',
  '/buzzmeter/articles/',
  '/buzzmeter/articles/stealth-marketing-regulation-sns/',
  '/buzzmeter/articles/hikakin-onicha-why-buzz/',
  '/buzzmeter/articles/sns-fire-timeline/',
  '/buzzmeter/articles/youtuber-risk/',
  '/buzzmeter/articles/salary-transition/',
  '/buzzmeter/articles/logistics-black-box/',
  '/buzzmeter/articles/influencer-pattern/',
  '/buzzmeter/articles/applications-guide/',
  '/buzzmeter/articles/system-changes-2024/',
  '/memomail/',
  '/memomail/privacy/',
  '/memomail/terms/',
  '/memomail/support/',
  '/price-scan/',
  '/price-scan/privacy/',
  '/privacy',
  '/privacy/pitto-kigen',
  '/support/pitto-kigen',
  '/apps/lesson-techo/',
  '/apps/lesson-techo/privacy/',
  '/apps/lesson-techo/terms/',
  '/apps/tsukulog/',
  '/apps/tsukulog/privacy/',
  '/apps/tsukulog/terms/',
  '/apps/taxi-tedori/',
  '/apps/taxi-tedori/privacy/',
  '/apps/taxi-tedori/terms/',
  '/apps/souzoku-zu/',
  '/apps/souzoku-zu/privacy/',
  '/apps/souzoku-zu/terms/',
  '/apps/okyakusama-karte/',
  '/apps/okyakusama-karte/privacy/',
  '/apps/okyakusama-karte/terms/',
  '/apps/hitori-tenko/',
  '/apps/hitori-tenko/privacy/',
  '/apps/hitori-tenko/terms/',
  '/apps/genka-soroban/',
  '/apps/genka-soroban/privacy/',
  '/apps/genka-soroban/terms/',
  '/apps/ky-sheet/',
  '/apps/ky-sheet/privacy/',
  '/apps/ky-sheet/terms/',
  '/apps/nouyaku-keisan/',
  '/apps/nouyaku-keisan/privacy/',
  '/apps/nouyaku-keisan/terms/',
  '/apps/nenkaicho/',
  '/apps/nenkaicho/privacy/',
  '/apps/nenkaicho/terms/',
  '/apps/chakujun-memo/',
  '/apps/chakujun-memo/privacy/',
  '/apps/chakujun-memo/terms/',
  '/apps/darts-renshu/',
  '/apps/darts-renshu/privacy/',
  '/apps/darts-renshu/terms/',
  '/apps/atarigoyomi/',
  '/apps/atarigoyomi/privacy/',
  '/apps/atarigoyomi/terms/',
  '/apps/gomi-no-hi/',
  '/apps/gomi-no-hi/privacy/',
  '/apps/gomi-no-hi/terms/',
  '/apps/trip-nenpi/',
  '/apps/trip-nenpi/privacy/',
  '/apps/trip-nenpi/terms/',
  '/apps/bowlinghitooshi/',
  '/apps/bowlinghitooshi/privacy/',
  '/apps/bowlinghitooshi/terms/',
  '/apps/ketsuatsu-techo/',
  '/apps/ketsuatsu-techo/privacy/',
  '/apps/ketsuatsu-techo/terms/',
  '/apps/pet-tsuin/',
  '/apps/pet-tsuin/privacy/',
  '/apps/pet-tsuin/terms/',
  '/apps/netsu-memo/',
  '/apps/netsu-memo/privacy/',
  '/apps/netsu-memo/terms/',
  '/ooya-note/',
  '/ooya-note/privacy/',
  '/ooya-note/terms/',
  '/machi-anzen-map/',
  '/machi-anzen-map/privacy/',
  '/reptile-sns/',
  '/reptile-sns/privacy/',
  '/reptile-sns/guidelines/',
  '/arumono-recipe/',
  '/arumono-recipe/privacy/',
  '/recipescrap/',
  '/recipescrap/privacy/',
  '/recipescrap/terms/',
  '/pitto-hosho/',
  '/pitto-hosho/privacy/',
  '/apps/sodachi/',
  '/apps/sodachi/privacy/',
  '/apps/sodachi/terms/',
  '/souba-watch/',
  '/souba-watch/privacy/',
  '/atoichi/',
  '/atoichi/privacy/',
  '/atoichi/terms/',
];

/** public/ 配下のファイルの最終コミット日（取れなければ fallback） */
function gitDate(path: string, fallback: string): string {
  const candidates = path.endsWith('/')
    ? [`public${path}index.html`]
    : [`public${path}.html`, `public${path}/index.html`];
  const file = candidates.find((f) => existsSync(f));
  if (!file) return fallback;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : fallback;
  } catch {
    return fallback;
  }
}

/** src/ 配下のファイルの最終コミット日（取れなければ fallback） */
function gitDateOf(file: string, fallback: string): string {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : fallback;
  } catch {
    return fallback;
  }
}

const maxDate = (dates: string[]) => dates.reduce((a, b) => (a > b ? a : b));

export const GET: APIRoute = async () => {
  const toolsDate = SITE.toolsPublished;
  const guides = await getGuides();
  const appsDate = gitDateOf('src/data/apps.ts', toolsDate);
  const guideDates = guides.map((g) => isoDate(updatedOf(g)));
  const guideIndexDate = maxDate([appsDate, ...guideDates]);

  const lpPaths = new Set(APPS.map((a) => a.lpPath));
  const urls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: '/', lastmod: gitDateOf('src/pages/index.astro', toolsDate), priority: '1.0' },
    { loc: '/tools/', lastmod: toolsDate, priority: '0.9' },
    { loc: '/apps/', lastmod: guideIndexDate, priority: '0.9' },
    ...TOOLS.map((t) => ({ loc: `/${t.slug}/`, lastmod: toolsDate, priority: '0.8' })),
    // アプリのLP（public/ の静的ページ）
    ...APPS.map((a) => ({ loc: a.lpPath, lastmod: gitDate(a.lpPath, toolsDate), priority: '0.8' })),
  ];

  urls.push({ loc: '/en/', lastmod: '2026-10-15', priority: '0.8' });
  urls.push({ loc: '/about/', lastmod: gitDateOf('src/pages/about.astro', '2026-10-17'), priority: '0.4' });
  urls.push({ loc: '/site-privacy/', lastmod: '2026-10-17', priority: '0.3' });
  urls.push({ loc: '/en/privacy/', lastmod: '2026-10-17', priority: '0.3' });
  // 図鑑（動き・UI部品 × 日本語・英語。src/data/ugoki|ui/entries(-en)/ から自動で載る）
  for (const pair of Object.values(BOOKS)) {
    for (const b of Object.values(pair)) {
      if (b.entries.length === 0) continue;
      const dates = b.entries.map((u) => u.updatedAt ?? u.publishedAt);
      urls.push({ loc: b.base, lastmod: maxDate(dates), priority: '0.9' });
      for (const u of b.entries) urls.push({ loc: `${b.base}${u.slug}/`, lastmod: u.updatedAt ?? u.publishedAt, priority: '0.7' });
    }
  }

  if (guides.length > 0) {
    urls.push({ loc: '/guide/', lastmod: guideIndexDate, priority: '0.8' });
    // noindex: true の記事（2026-10-17 記事監査）は載せない
    for (const g of guides.filter((x) => !x.data.noindex)) {
      urls.push({ loc: `/guide/${g.id}/`, lastmod: isoDate(updatedOf(g)), priority: '0.7' });
    }
    // 記事が1本以上あるアプリの記事一覧だけ（0本のページは noindex なので載せない）
    // 近日公開のアプリ（upcoming-apps.ts）の記事一覧も、記事があれば載せる
    for (const a of [...APPS, ...UPCOMING_APPS]) {
      const own = guides.filter((g) => g.data.app === a.slug);
      if (own.length === 0) continue;
      urls.push({
        loc: `/guide/app/${a.slug}/`,
        lastmod: maxDate(own.map((g) => isoDate(updatedOf(g)))),
        priority: '0.6',
      });
    }
  }

  for (const p of LEGACY_PATHS) {
    if (lpPaths.has(p)) continue;
    urls.push({ loc: p, lastmod: gitDate(p, toolsDate), priority: '0.5' });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE.url}${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
