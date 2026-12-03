
## 2026-09-07 トップページ刷新

- `src/pages/index.astro` を全面書き換え（生成り色背景＋深緑アクセント、ヒーロー見本カード、ツール検索・絞り込み、つくったもの再構成）。
- `src/layouts/BaseLayout.astro` に `chrome="home"`（トップ専用ヘッダー/フッター）と `appearance="light"` を追加。トップ以外のページは従来のヘッダー・テーマ切替のまま。
- `public/`・`vercel.json`・DNS は一切触っていない。本番で5種のセキュリティヘッダーと主要URLの200を確認済み。
- 設計書のルール「標語をトップに置かない」とはズレるが、オーナー提供の参考画像に見出し「役に立つを、かたちにする。」があったため、参考画像を優先した。

## 2026-10-12 アプリ導線サイト化の土台

- `src/data/apps.ts` がiPhoneアプリ10本の正本（名前・一言・機能・料金・App Store URL・アイコン・LPのtitle/description）。評価は iTunes lookup の実データ（ピッと期限のみ 5.0/1件）。そだち・ピッと保証・相場ウォッチは未配信なので載せない。
- アイコンは `public/app-icons/<slug>-256.webp`（表示）・`-512.png`（構造化データ/OGP）、App Store公式日本語バッジは `public/badges/`。
- 新規ページ: `/apps/`（カテゴリ別ハブ・ItemList）、`/guide/`・`/guide/<slug>/`（記事。Article/FAQPage/BreadcrumbList・apple-itunes-app）・`/guide/app/<slug>/`（記事0本のアプリは noindex＋サイトマップ除外）。
- 記事は `src/content/guide/*.md`（書式は同フォルダの README.md）。サンプル2本（レシピスクラップ・大家ノート）。
- 静的LPは `node scripts/sync-lp.ts` で apps.ts から title/description/OGP・apple-itunes-app・SoftwareApplication・下部導線（関連する記事/他のアプリ）を差し替える（目印コメント内だけ・何度実行しても同じ）。メモびゅん（Next.js書き出し）は埋め込みデータ側も同じ文字列で置換、下部導線は</body>直前（フッターの下）。
- あるものレシピ・つくログのLPに残っていた「近日公開」をApp Storeリンクに差し替え。
- ツール→アプリ導線は `src/data/tools.ts` の APP_PROMOS（loan・genka-shokyaku→大家ノート、days・denkidai→ピッと期限、percent→ピッと最安）。
- トップの「つくったもの」からピッと保証・そだち・相場ウォッチを外し、10本すべてを掲載。ヘッダー/フッターに /apps/・/guide/。
- vercel.json・data/app-seo/ は触っていない。デプロイ未実施。

## 2026-10-12 トップから安全マップ本体への直接リンク

- 背景: Search Console で /anzen/ 系4ページが「クロール済み - インデックス未登録」、紹介ページ /machi-anzen-map/ は未認識。トップからは紹介ページへのリンクしか無かった。
- `src/pages/index.astro` の「つくったもの」下段で、まちの安全マップのカードだけ `links` を持たせ、カード下に文字リンク「地図を開く」(/anzen/)・「交通事故」(/anzen/jiko/)・「不審者」(/anzen/fushinsha/)・「地域別の件数」(/anzen/chiiki/) を並べた。リンクの入れ子を避けるため、`links` があるカードは `div.hm-mini-group` で包む。各リンクは高さ44px。
- web-release で検品済み（ヘッダー5種は200/404とも有り、機微パス404、秘密情報の混入なし、npm audit の指摘は静的書き出しのため非該当）。本番反映と4リンク先の200を確認済み。
- Search Console でトップ（https://motytools.com/）のインデックス登録リクエストを10/12に1回送信。次の一手: 1〜2週間後に /anzen/ 系4ページと /machi-anzen-map/ の登録状況を再計測。

## 2026-10-12 アトイチ（筋トレ記録アプリ）のLP・規約・1RM計算ツール

- 公開: `/atoichi/`（LP）・`/atoichi/privacy/`・`/atoichi/terms/`（すべて `public/atoichi/` の静的HTML、共通CSSは `atoichi.v1.css`）、`/1rm/`（Astro。ツール台帳 `src/data/tools.ts` に新カテゴリ `body`＝筋トレ・運動、計算は `src/lib/rm.ts`）。本番200・ヘッダー5種確認済み。
- アトイチは未配信のため `src/data/apps.ts` には載せていない（台帳は配信済みだけ）。トップの小カード（`src/pages/index.astro` の compact）とサイトマップ（LEGACY_PATHS）にだけ手で追加。
- App Store公開後の差し替え: `public/atoichi/index.html` 内の「【差し替え 1/4〜4/4】」コメント4箇所、`src/pages/1rm/index.astro` の「【差し替え】」1箇所。公開後は apps.ts に移し、トップは appMini に切り替え、`node scripts/sync-lp.ts` の対象になるか確認する。
- スクショ差し替え: `public/atoichi/img/shot-1.webp`〜`shot-5.webp`（900x1950）。ファイル名を変えて（例 shot-1-v2.webp）index.html の参照も直す。

## 2026-10-12 アプリ誘導記事122本を公開
- /guide/ 配下に記事122本（10アプリ×12本＋見本2本）。検品記録は data/app-seo/qa-batch1.md・qa-batch2.md。全記事 A/B 判定、C 0本。
- 本番反映は `npx vercel deploy --prod --yes`（git push の自動デプロイは失敗中・原因未調査）。
- 既知の残り: /memomail/ が参照する /favicon.ico・/apple-touch-icon.png が404（以前から）。

## 2026-10-14 Googleへの登録依頼
- サイトマップ201本（全200・noindexなし・robots案内あり）を検品。メモびゅんの規約・プライバシー・サポートの canonical が紹介ページを指していたのを自分自身に修正、/privacy 系3ページに canonical を追加（コミット bd91119、本番反映済み）。
- Search Console で sitemap.xml を再送信、主要12本の登録をリクエスト。残り148本の日付つき予定は /Users/moty/deskclaude/projects/app-findability/2026-10-14/google-index.md（10/15〜10/29、1日10本）。API認証は読み取り専用なので登録リクエストは画面操作。

## 2026-10-14 うちの爬虫類のコミュニティガイドライン公開・旧URLの救済
- 新規 `public/reptile-sns/guidelines/index.html`（プライバシーと同じ見た目）。中身はアプリ・Supabase に実在する仕組み（通報6理由・24時間以内の確認・ミュート・ブロック・生餌写真のぼかし・削除/ぼかし/アカウント停止・異議は「ご意見・要望」）だけ。
- アプリの GUIDELINE_URL `https://motytools.com/uchino-hachu/guidelines/` は vercel.json の rewrite で同ページを200で返す（canonical は /reptile-sns/guidelines/）。
- 配信中の旧版アプリ（1.0・1.1.0）が持つ旧URLを vercel.json の redirect で救済: /uchino-hachu/ と /uchino-hachu/a/:id → /reptile-sns/、/uchino-hachu/privacy/ → /reptile-sns/privacy/、/uchino-hachu/terms/ → Apple 標準EULA（1.1.1 と同じ規約）。
- LP・プライバシーのフッターとサイトマップに /reptile-sns/guidelines/ を追加。本番で全URL 200・ヘッダー5種・機微パス404を確認済み。

## 2026-10-15 Webの動きの図鑑（/ugoki/）
- LP・Webサイトの動きの演出32種（X上の「演出の名前」まとめ24種＋カウントアップ・タイプライター・スケルトン・アコーディオン・スクロールスパイ・トースト・上に戻る・タブ下線）を、動く見本・使いどころ・作り方のコード・AIへの頼み方つきで1演出1ページに。一覧 /ugoki/ は検索・種類の絞り込みつき。
- 正本: 記事 `src/data/ugoki/entries/<slug>.ts`、見本 `src/components/ugoki/demos/<slug>.astro`（ファイルを置くだけで一覧・サイトマップに載る）。書き方の決まりは `src/data/ugoki/WRITING.md`。
- 見本の自動再生は `src/lib/ugoki/runtime.ts`（scroll / pointer / loop / script の4型。見えている間だけ動く・触ると止まり4秒後に再開・動きを減らす設定では止める）。枠と共通部品は `src/components/ugoki/UgFrame.astro`、「見どころ」の点線は `data-ug-focus`。
- 検査: `node scripts/check-ugoki.mjs`（見本がサイト共通の global.css のクラス名とぶつかっていないか）。OG画像は `node scripts/gen-og-ugoki.mjs` で public/og/ugoki/ に再生成。
- 導線: トップの小カード・トップのメニュー・フッター・サイトマップ（33件）。
- 本番反映済み（vercel CLI。サンドボックス内だとアップロードが途中で切れることがあり、外で実行して通った）。本番で33ページ200・ヘッダー5種・機微パス404を確認。
- 10/15 Search Console: sitemap.xml を再送信（読み込み235件・成功）。登録リクエストは /ugoki/・/ugoki/parallax/・/ugoki/sticky-header/・/ugoki/fade-in/ の4本（残り29本はサイトマップ経由で待つ）。
- 次の一手: 10/29ごろに表示回数と検索語を見て、題名の言い回しを調整。

## 2026-10-15 図鑑の第2弾: つまみ・英語版・UI部品の図鑑
- 4冊を同じ型で運用: 動き /ugoki/・/en/motion/（32種）、UI部品 /ui/・/en/ui/（30種）、英語の入口 /en/。本の設定は `src/data/zukan.ts`、ページのひな形は `src/components/zukan/`（ZukanArticle・ZukanIndex・ZkCard・Tuner）、入口ページは src/pages/{ugoki,ui,en/motion,en/ui}/ の薄いファイル。
- 記事: `src/data/{ugoki,ui}/entries/<slug>.ts`（日本語）・`entries-en/<slug>.ts`（英語。翻訳ではなく英語圏の検索向けに書き直し）。見本: `src/components/ugoki/demos/`（動き）・`ui-demos/`（UI部品）。一覧ページの文章は `src/data/{ugoki,ui}/hub.ts`。
- つまみ: 記事の `tune` を書くと見本の下に出る。見本には CSS 変数 `--t-<key>`、code・prompt の `{{key}}`/`{{key:n}}`/`{{key:t}}` が一緒に変わる（`src/lib/zukan/tune.ts`）。
- 英語ページは BaseLayout の `lang="en"`（英語ヘッダー・フッター）、日英は hreflang（x-default は英語）で対応付け。
- 決まりと落とし穴は `src/data/ugoki/WRITING.md`（第2弾・撮影のコツ・書き方の落とし穴）。検査 `node scripts/check-zukan.mjs`、撮影 `node scripts/shoot-zukan.mjs`、OG画像 `node scripts/gen-og-ugoki.mjs`（4冊128枚）。URL に `?ugstill` で自動再生を止められる。
- 校閲: 日本語UI30本・英語動き32本・英語UI30本を別担当が技術と文章の両面で点検済み。
- 本番反映済み（vercel CLI をサンドボックス外で実行）。本番で4冊の129ページ＋/en/ が200、ヘッダー5種、hreflang、OG画像を確認。Search Console はサイトマップ再送信（331件読み込み）、登録リクエストは /en/・/en/motion/・/ui/・/en/ui/。
- 次の一手: 10/29ごろに日英それぞれの表示回数と検索語を見て題名を調整。英語版の被リンク・紹介（英語圏のデザイン系コミュニティ）を検討。

## 2026-10-17 図鑑の紹介・掲載依頼の下書き（docs/outreach/）
- zenn.md / qiita.md / show-hn.md / reddit.md / directories.md / README.md を作成。どこにも投稿していない。サイトのコードは未変更
- 出す順番と担当は docs/outreach/README.md。投稿ボタン・ログインはオーナー
- 残作業: オーナーの投稿待ち。Awesome CSS Learning への依頼は「作成から2週間」規則のため 10/29 以降

## 2026-10-17 図鑑の第3弾: 資料レイアウトの図鑑（/shiryo/）の土台と手本4本
- 3冊目の本 `shiryo`（日本語のみ。英語 /en/slides/ は0件の間リンク・hreflang・ページなし）。データ `src/data/shiryo/{entries,hub.ts}`、見本 `src/components/ugoki/shiryo-demos/`、枠 `SlideFrame.astro`（16:9・幅960基準の `--u`）。
- 手本4本: two-column（No.3）・bar-chart（26）・gantt（52）・problem-solution（76）。残り96本の番号・slug・名前・分類と書き方は `src/data/ugoki/WRITING.md` の第3弾（100種の表は check-zukan が照合）。
- 共通の変更: select のつまみは見本に `data-t-<key>` 属性でも届く（Demo/Tuner）。記事末尾・一覧頭の「ほかの図鑑」リンクは2冊ぶん出る（otherBooks）。トップのカード・フッターに /shiryo/ を追加。OG画像は `node scripts/gen-og-ugoki.mjs shiryo`。撮影スクリプトに時間切れを追加。
- 未公開（デプロイしていない）。撮影は `.shots/shiryo-pilot/`（git管理外）。

## 2026-10-17 検索登録の診断を受けた手直し（docs/seo-diagnosis-2026-10-17.md）
- 運営者情報 `/about/`（`src/pages/about.astro`）を新設: 屋号・運営形態（個人の開発者）・サイトにあるもの（数は台帳から自動）・作り方と確かめ方（AIを下書きに使い人が確認）・出典と更新の考え方・広告（AdSense・GA。アフィリエイトは現在なし）・問い合わせ（各アプリの「ご意見・要望」。メール窓口なし）。AboutPage＋Organization（`@id` = https://motytools.com/#organization）。sameAs はリポジトリ内に自分の開発者ページ・Xの実URLが無いので入れていない。
- 導線: トップのフッター（旧「motytoolsについて」#about → /about/）・通常フッター・英語フッター（About motytools (Japanese)）・トップの紹介欄の文中。トップの Organization に @id・description を追加。
- `vercel.json`: `motytools-web.vercel.app` → https://motytools.com/ へ308（redirects の先頭）。ほかの `*.vercel.app`（デプロイごとの個別URL）は確認用に転送せず `X-Robots-Tag: noindex` だけ付ける（headers の2つ目）。既存のヘッダー5種はそのまま。
- 使い方ガイド: frontmatter `noindex: true`（スキーマ `src/content.config.ts`、書式は `src/content/guide/README.md`）。監査表 docs/guide-audit-2026-10-17.tsv の NOINDEX・MERGE-INTO 75本から指定の6本（gessha-shukin-houhou・gyosei-shobun-shirabekata・handmade-tanaoroshi・handmade-uriage-kanri・koutsujiko-tashuu・reizoko-recipe-ai）を除いた **69本を noindex,follow・サイトマップ除外**。検索に出す記事は **53本**（全122本）。ページとリンクは残す。一覧・アプリ別一覧・関連記事は検索に出す記事を先に並べ、CollectionPage の hasPart は検索に出す記事だけ。戻すときは各記事の `noindex: true` の行を消す。
- BaseLayout の noindex は `noindex,follow` に統一。
- トップの炎上マップのリンクを https://firemap.motytools.com/ に（旧 workers.dev）。
- 図鑑記事のメタ欄「ほかの呼び方」が375pxで折れる不具合: ラベルを折り返さない（ZukanArticle.astro）。資料の図鑑 gantt の注記「濃い部分は〜」は、つまみ「進み具合の塗り」が表示しないのとき消える。
- 安全マップの地図ページ（/anzen/ と6テーマ）の下に説明文は machi-anzen-map 側で追加（同リポジトリの CODEX_HANDOFF.md）。
- 未デプロイ・未コミット。気づき: `/privacy`（フッターの「プライバシーポリシー」）の中身はメモびゅんのプライバシーポリシーで、サイト全体（AdSense・GA）の方針ページが無い。

## 2026-10-29 毎週の記事更新（定期タスク）: ツール→記事の文中リンク
- GSC実測（28日・90日）: 検索語0行、表示はトップと /en/ だけ。4〜15位の記事が無いので、診断の優先①（内部リンク）を実施。
- /percent/・/days/・/genka-shokyaku/・/loan/・/tedori/ の「使いどころ」欄に、検索に出す記事7本（tanka-hikaku-keisan・handmade-nedan-kimekata・shomikigen-kanrihyo・gessha-hiwari-keisan・genka-shokyaku-fudousan・rimawari-keisan・handmade-kakuteishinkoku-ikurakara）への文中リンク。記事→ツールは既存なので往復になった。noindex の記事（chintai-shushi-keisan・fudousan-shotoku-keihi・yachin-nyukin-kakunin）には張っていない。/eigyobi/ は張れる記事が無いので見送り。
- 記録: data/seo/new-articles.md（新設）。
- 次回候補: ①検索に出す記事どうしで本文リンクが2本の記事（gyosei-shobun・koutsujiko-tashuu・shokuchudoku・tochi-mukashi・jibun-ate-mail-todokanai）に文脈の合う記事リンクを足す ②表示が出始めた記事があればその手直し。

## 2026-10-29 毎週の記事更新（定期タスク2回目）: 記事どうしの文中リンク
- GSC 28日は変化なし（検索語0行）。入ってくるリンクが少ない検索対象の記事5本へ、関係する記事の本文から6本張った（hikkoshi-chian-shirabekata→shokuchudoku-joho・gyosei-shobun-shirabekata、fushinsha-joho-map→hanzai-hassei-map、leopa-esa-tabenai・leopa-taiju-meyasu→leopa-dappi、instagram-recipe-hozon→instagram-recipe-insatsu）。リンク追加だけなので updatedAt は据え置き。
- 次回候補: ①tochi-mukashi-shirabekata・rimawari-keisan・yahoo-saiyasune-hyouji・gessha-hiwari-keisan・gessha-neage-oshirase（入るリンク1本）に文脈の合う記事から張る ②表示が出始めた記事があればその手直し。

## 2026-10-29 毎週の記事更新（定期タスク3回目）: 記事どうしの文中リンク
- GSC 28日は変化なし（検索語0行）。入るリンクが1本以下の検索対象記事4本へ文中リンク（gessha-mibarai-saisoku→gessha-hiwari-keisan、gessha-shukin-houhou→gessha-neage-oshirase、jan-code-kensaku→yahoo-saiyasune-hyouji、genka-shokyaku-fudousan→rimawari-keisan）。updatedAt は据え置き。
- 次回候補: ①表示が出始めた記事があればその手直し ②需要が確かめられる検索語があれば新しいガイド1本（内部リンクは主な不足をほぼ埋めた。tochi-mukashi-shirabekata は張れる文脈が無い）。

## 2026-10-30 点検の直しを取り込み・公開
- origin/fix/2026-10 を main に取り込み（直し43件。ページの削除・URL変更・新規ページなし。public/・vercel.json の変更なし＝LP・プライバシーは不変）。audit/ はリポジトリ直下で配信物に入らない。
- 公開日（publishedAt）の変更なし。資料の図鑑は未公開分（pricing・question は 10/31）を含め、日付どおり段階公開のまま。10/31・11/7 は再ビルド＋公開で増える。
- npm run build（333ページ）・check-zukan 問題なし。`npx vercel deploy --prod --yes`（サンドボックス外）で本番反映、直したページの200と直した文を確認。
- 残り: fix-log の見送り407件（要確認・低・日本語/薄い重複/検索の見え方）。詳細は audit/fix-log.md。

## 2026-11-05 毎週の記事更新（定期タスク4回目）: 記事どうしの文中リンク
- GSC 28日は変化なし（検索語0行）。検索に出す記事への内部リンクが0本だった7本へ文中リンク（家賃管理表⇄家賃滞納、材料からレシピ→余り物簡単レシピ、インスタ保存→クラシル保存上限、自分にメール→届かない確認点、JANコード⇄グラム単価）。updatedAt は据え置き。build 360ページ・check-zukan 問題なし。
- 次回候補: ①入るリンクが1本の記事（tochi-mukashi・instagram-recipe-insatsu 等）②表示が出始めた記事の手直し／需要が確かめられた新ガイド1本。

## 2026-11-06 アプリLPに操作画面を入れた（共通部品化）
- 対象: 配信中アプリ11本のLP。画像なしだった6本（レッスン手帳・大家ノート・つくログ・レシピスクラップ・ピッと最安・メモびゅん）と、ダミー画像1枚だった うちの爬虫類 に、App Store掲載用スクリーンショット（ASC APIで取得したjaの最新版）を幅560のWebP（各150KB以内）にして4〜5枚入れた。そだち（apps/sodachi）は指示で対象外。アトイチ・あるものレシピ・まちの安全マップ・ピッと期限は既存の画像を使い続ける（ピッと期限はwidth/heightだけ追記）。
- 仕組み: 一覧 `data/lp-shots.json`（apps=差し込み対象・existing=既存画像・exempt=対象外）／部品CSS `public/assets/lp-shots.v1.css`／`scripts/lp-shots.mjs`（inject=LPへ差し込み・check=検品）／`scripts/lp-shots-convert.mjs`（PNG→WebP）。`npm run build` の前に自動で inject→check が走り、App Storeリンクがあるのに一覧に無いLP・画像3枚未満・alt/width/height欠け・150KB超・最初の1枚以外がlazyでない、のどれかでビルドが止まる。
- 新しいアプリ: ストア画像を取得→`data/lp-shots.json` の apps に slug・名前・alt付きで足す→`node scripts/lp-shots-convert.mjs <画像の親フォルダ>`→`npm run lp:shots`。
- メモびゅん（/memomail/）はNext書き出し。差し込み式だと画面の再構築で消えるため、画像は別リポジトリ `/Users/moty/Documents/New project/apps/memomail-lp` の `app/page.tsx`（SCREENSHOTS・画面の見出し）と `public/shots/` に入れ、build→rsync→`node scripts/sync-lp.ts` で反映した。一覧では source:next にして差し込みを飛ばし、検品だけ行う。
- reptile-sns の飾り用の空の端末イラスト（hero-shot）は外し、操作画面に置き換えた（hero.jpg/webpは残置・未参照）。
- 画像はストア用の販促画像（見出し文入り）をそのまま使用。実名・住所・電話・メールは写っていない（メモびゅんはexample.comのダミー）。

## 2026-11-06 アプリ誘導記事・第0段（検索登録の手当て・アイキャッチ・アトイチ・LP画像）
- 計画の正本は非公開リポジトリ側（deskclaude/projects/app-articles/PLAN.md の §3.1・§9）。ここには作業結果だけ書く。
- サイトマップ: 検索に出す記事53本は全部載り、noindex の69本は1本も載っていない（本番で照合）。10/17の監査どおりで異常なし。
- /guide/ アイキャッチ: frontmatter `image`（`/guide/<slug>/eyecatch.webp`）と `imageAlt`。記事の先頭に表示、og:image・構造化データの image が記事別になる。無ければ従来どおり共通画像。`scripts/check-guide-images.mjs`（`npm run guide:images`、`npm run build` の前に自動実行）が、公開日 2026-11-07 以降の記事に image が無い・ファイルが無い・1200x630でない・WebPでない・60KB超をビルドで止める。既存122本は対象外（11/8以降の全サイト作業で付ける）。README.md の frontmatter 表に追記済み。
- トップに「使い方ガイドの解説記事」の直接リンク枠を追加（`FEATURED_GUIDES`、入るリンクが少ない検索対象の記事8本）。
- アトイチ: ASCで 1.0.0 配信中を確認。`apps.ts` に登録（hobby・HealthApplication・relatedTools 1rm）、LPの「近日公開」と差し替えコメントを撤去して App Store リンクに、LP独自のSoftwareApplicationは台帳側（sync-lp）に統一、1RMツール・トップのカードも更新、アイコンは public/app-icons/atoichi-*。LPのFAQに自重種目の項目を追加（実物で確認済み。Apple Watch は未対応のまま）。sync-lp を回すと全LPの「アプリ一覧（N本）」が11→12本になった（そだちのLPだけは触らず戻したので11本のまま）。
- LP画像: ピッと期限（7月の10枚→1.2.4のストア画像10枚 `shots/NN-v2.jpg`）、まちの安全マップ（旧4枚→今の6枚 `shots/NN-v3.webp`）を差し替え。あるものレシピ・アトイチは今のアプリ画面と一致で据え置き。写っているのは架空データのみ。
- ビルド約15秒（361ページ）、`vercel deploy --prod` 全体で約2分。公開頻度は週2回まで・記事は8本単位。
- 本番反映済み（vercel CLI）。記事3本・LP4本・/1rm/・/apps/・/guide/・sitemap が200、画像が読める、ヘッダー5種あり。

## 2026-11-11 配信を Cloudflare へ移した
- Vercel の無料チームが 11/9 21時に配信回数の超過で停止（402、再開予定 12/9）。motytools.com を Cloudflare Workers の静的配信に移した（Worker `motytools-web`、経路 motytools.com/* と www.motytools.com/*）。静的ファイルの配信は無料で回数の上限なし。
- 公開は `npm run deploy`（astro build → wrangler deploy）。git push では本番に出ない。
- vercel.json の転送・www・共有ページ（api/reptile-post.js）は cloudflare/worker.js で再現。/privacy などは静的配信が自動で .html を返す。
- 確認：サイトマップ366ページ全部200、/privacy・/anzen/・www→本体の転送OK。/anzen* は machi-anzen-map の Worker のまま。
- 試し用：motytools-web-preview（wrangler.preview.jsonc、経路なし）。
- 戻し方：Cloudflare で Worker `motytools-web` の経路2つを外す（Vercel が再開していれば元に戻る）。

## 2026-11-11 アプリ誘導記事・第1段8本（/guide/）
- 追加: gessha-bukuro-template・kyoshitsu-kiyaku-template・gessha-mibarai-jikou・piano-koushi-keihi（レッスン手帳）、instagram-collection-narabikae・recipe-kanri-excel（レシピスクラップ）、shuzenhi-shihonteki-shishutsu・yachin-tainou-tokusokujo（大家ノート）。publishedAt 2026-11-11。
- 各記事に配布物（PDF・xlsx・docx・txt）とアイキャッチを `public/guide/<slug>/` に置いた。配布物とアイキャッチの元HTML・生成スクリプトは非公開側（deskclaude/projects/app-articles/deliverables/・eyecatch/）。
- アイキャッチは `node scripts/gen-guide-eyecatch.mjs <html> <slug>`（Chromeで撮影→WebP・60KB以下）。共通の型は非公開側の eyecatch/base.css。
- 既存 yachin-tainou-taiou.md に督促状の記事への文中リンクを1本追加（updatedAt据え置き）。
- 点検: 記事ごとに別担当が一次資料（国税庁・e-Gov・消費者庁・日本郵便・裁判所・Instagram/Microsoft/Google公式ヘルプ）で照合と日本語校閲、題は別担当が題だけで判定。
- 次の確認: **11/25（14日後）と12/9（28日後）** に8本のURL検査と表示回数を見る。8本のうち4本以上が「登録済み」なら第2段（16本）へ。2本未満なら止めて外部リンク不足の手当てを優先（計画 PLAN.md §3・§9）。

## 2026-11-12 週次: 内部リンク5回目
- GSC 28日は検索語0行のまま。被リンク1本だった4記事（shuzenhi-shihonteki-shishutsu・handmade-genka-keisan・reitou-hozon-kigen・shomikigen-barcode）へ、rimawari-keisan・genka-shokyaku-fudousan・minne-tesuryo-keisan・shomikigen-kanrihyo から文中リンク。コミット b24d4d6、npm run deploy で本番反映、sitemap 374本すべて200。記録は data/seo/new-articles.md。

## 2026-11-14 アイキャッチを写真に差し替え
- /guide/ 全130本のアイキャッチを、画像生成で作った実写風の写真に差し替え（文字は記事の題材の短い言葉と「motytools」の2つだけ。題や数字を並べた文字カードはやめた）。ファイル名は同じ `public/guide/<slug>/eyecatch.webp`（1200x630・300KB以下、130本で約9MB）、`imageAlt` は写真の説明文に書き換え。
- 旧 `scripts/gen-guide-eyecatch*.mjs`（文字カード）は削除。置くのは `node scripts/place-guide-eyecatch.mjs <slug> <画像> "<imageAlt>"`。`scripts/check-guide-images.mjs` は上限を60KB→300KBにし、画像の無い記事でビルドを止める検品はそのまま。
- 真相メモ: 9本の共有画像 `public/buzzmeter/og/<slug>.png` を写真（「真相メモ」入り）に差し替え。文字カードだった記事先頭の2枚（`images/onicha-discussion.svg`・`images/stealth-marketing.svg`）は同じ名前のまま写真を埋め込んだSVGにし、alt を書き換え。`scripts/patch-buzzmeter-og.mjs` は既存の og 画像を上書きしないように変更。
- npm run build OK（guide アイキャッチ検品 130本 OK）。本番は未反映（`npm run deploy` で出る）。

## 2026-11-19 週次: 内部リンク6回目
- GSC 28日は検索語0行のまま。被リンク（検索に出す記事からの文中リンク）が1本だけだった記事13本へ、話が続く箇所から12本張った（対象と理由は data/seo/new-articles.md）。updatedAt は据え置き。
- 残り: 被リンク1本のままは jan-code-kensaku・obsidian-iphone-memo・rolling-stock-kanri・tochi-mukashi-shirabekata の4本（張れる文脈が無い）。内部リンクはほぼ打ち止め。次は 11/25 の第1段8本の登録確認、表示が出た記事の手直し。
- コミット 6d00212、npm run deploy で本番反映、sitemap 398本すべて200、入れたリンク12本を本番で確認。git push はしていない（main は origin より先行。本番は wrangler で出る）。

## 2026-11-19 新アプリ6本の誘導記事・第1弾12本（/guide/、未デプロイ）
- 追加: mahjong-heikin-chakujun・mahjong-top-rentai-rasukaihi（着順メモ）、darts-bull-ritsu・darts-countup-ppr（家練カウンター）、gomi-dai2-dai4-kakushu・gomi-nenmatsu-nenshi（ごみの日きっちり）、interval-byousu-kimekata・iphone-timer-naranai（消しても鳴るタイマー）、kyudo-tekichuritsu・kyudo-kaichu-zannen（弓道 中り暦）、mantanhou-nenpi・bike-kyuyu-meyasu（トリップ燃費）。一覧・ねらう言葉・出典・アイキャッチは docs/guide-batch-2026-11-19.md。
- 仕組み: 公開前のアプリは `src/data/upcoming-apps.ts`（近日公開の台帳）に置き、記事の frontmatter `app:` に使える（content.config の enum に追加）。記事ページは誘導ブロック `UpcomingCta.astro`（紹介ページへのリンク1つ・App Store なし）を `[[app]]` の位置に1回だけ出し、記事末尾の誘導ブロック・apple-itunes-app・先頭チップのリンクは出さない。/guide/・/guide/app/<slug>/・sitemap にも並ぶ。apps.ts・/apps/ ハブ・LP同期（sync-lp）は触っていない。
- 配信が始まったら: upcoming-apps.ts から消して apps.ts に正式登録（記事の `app:` はそのまま）。記事末尾の「2026年11月時点ではApp Storeでの公開前です」の1文を直す（12本、grep で探せる）。
- npm run build OK（414ページ・アイキャッチ検品142本OK）。公開で増えるファイル: 記事12・画像12・アプリ別一覧6（新規30）＋/guide/・sitemap.xml・/about/ の本数表示など。ビルドの並び順の揺れで同じ日付の記事一覧なども毎回差分が出るので、R2の書き込みは60前後の見込み。
- 気づき（未対応・担当外）: /apps/keshitemonaru/（消しても鳴るタイマーの紹介ページ）が sitemap.xml の LEGACY_PATHS に入っていない（ほかの5本は入っている）。

## 2026-11-23 Google 向けの入口記事2本（/guide/、下書きのまま・未公開）
- 追加: `yachin-kanri-app-erabikata`（家賃管理アプリの選び方・大家ノート）、`gessha-kanri-app-erabikata`（月謝管理アプリの選び方・レッスン手帳）。既存の比較記事（yachin-kanri-app-hikaku・gessha-kanri-app、どちらも noindex）とは別物で、道具ごとの管理の手順・記入例・失敗しやすい点が中心。
- **どちらも `draft: true`。** アイキャッチを画像生成で作れなかったため（Codex が使用量の上限。ログの表示では 11/26 11:16 に戻る）。指示文は非公開側 `deskclaude/projects/app-articles/eyecatch/batch-2026-11-23/*.prompt.txt` に置いてある。
- 公開までの残り: (1) 上の指示文で画像を作る（`codex exec -m gpt-6-sol --skip-git-repo-check --sandbox danger-full-access - < <指示文>`）、(2) `node scripts/place-guide-eyecatch.mjs <slug> <画像> "<imageAlt>"`、(3) frontmatter の `draft: true` を消す、(4) `npm run build`、(5) 既存の yachin-kanrihyo-template・gessha-kanrihyo-excel などから文中リンクを1本ずつ張る（下書きの間はリンク切れになるので張っていない）。
- 他社アプリの事実は 2026-11-23 に App Store の各ページ（説明文・アプリ内購入・バージョン履歴）で確認。公開が遅れたら確認日と中身を見直す。
- 自社アプリの値段は「月額・年額とも初回7日間の無料期間つき」と書いた（11/23 から月額にもお試し）。11/23 朝の時点で App Store の説明文は「年額のみ7日間」のままだったので、公開前に店頭の表記とそろっているか確かめる。無料の範囲は大家ノート＝1物件・3室、レッスン手帳＝在籍5人（アプリのコードで確認）。
- 確認: draft を外して仮の画像を当てた別フォルダへのビルドで、2本とも表示・375px 幅で横はみ出しなし（表は枠内で横スクロール）・内部リンク切れ0・sitemap.xml に2本載ることを確認。本番用の `npm run build` は下書きのまま通る（2本は出力されない）。

## 2026-11-26 週次: 家賃管理アプリの選び方を公開
- `yachin-kanri-app-erabikata` の下書きを外して公開。アイキャッチは画像生成で作成（文字「家賃の管理」「motytools」、後載せなしを記録で確認）。大家ノートの料金を 1.0.10（11/26配信）の店頭表記に合わせ、買い切り19,800円を追記。publishedAt/updatedAt は 2026-11-26。
- 文中リンク: yachin-kanrihyo-template の文末にあった noindex の比較記事へのリンクを、新記事宛てに差し替え。
- 残り: `gessha-kanri-app-erabikata`（指示文は app-articles/eyecatch/batch-2026-11-23/）と、9bc1268 の下書き3本（gessha-kanri-hajimekata・shomikigen-kireru-mae-kotsu・yachin-kanri-hajimekata）はアイキャッチ未作成で draft のまま。レッスン手帳も買い切りが入ったかを店頭で確かめてから出す。

## 2026-12-01 大家ノートの紹介ページを 1.0.12 に合わせて更新・公開
- `public/ooya-note/index.html`: 買い切り「ずっと使えるプラン」（自動更新なし・解約不要）、売却した物件の保管、写真ごとのバックアップと機種変更、書類の保管（Premium）、アイコンの未入金の件数、「この先の見通し」（1.0.12 から・審査中と明記・断り書きつき）を追加。ヒーローに「会員登録なし／外に送らない／解約は設定から」の3点。「5分で終わる」は外した。
- 画像は6枚に差し替え（`shots/lp-0N-v2.webp`。元は ooya-note/store の appstore-1.0.10〜1.0.12 の 6.7）。`data/lp-shots.json` に `ver` を足せるようにした（`scripts/lp-shots.mjs`・`lp-shots-convert.mjs`。無ければ従来どおり v1）。
- privacy・terms: 書類の写真（端末内のみ・ライブラリ全体は求めない）、写真入りバックアップ、月額・年額ともお試し、買い切り、見通しの断り書き。最終改定日 2026-12-01。
- 公開: `npm run deploy` 済み。本番で LP・privacy・terms・画像6枚 200、ヘッダー5種、sitemap 438件すべて 200、390px・360px で横はみ出しなし。
- 知っておくこと: この作業フォルダは枝 `lp-pricing-1124`（main より先。main は取り込み済みの祖先）。本番はこの枝から出している。node_modules が消えていたので `npm ci` で入れ直した。
- 残り: 1.0.12 が公開されたら見通しの節の「審査中です」の1文を外す。

## 2026-12-02 ピッと期限の紹介ページを 1.4.0（買い物リスト）に合わせて更新・公開
- `public/pitto-kigen/index.html`: 特徴の下に「バージョン 1.4.0 から／買い物リストが加わります。」の節（札4枚: 家にある数と期限・使い切ったらひと押し・買ったら在庫へ・家族と共有）。「1.4.0 はこれから公開する版」と明記。価格の無料欄に「買い物リストも無料」、プラス欄に「使い切った物を自動でリストへ」。画像は差し替えていない。
- `public/privacy/pitto-kigen.html`（日英）: 共有中は買い物リストも在庫と同じクラウドに保存（保存する項目・開始時と終了時の扱い・買った印のまま7日で自動削除）。最終更新日 2026-12-02。
- `public/support/pitto-kigen.html`（日英）: 「すべて端末内のみ」を、共有中はクラウドに保存される実態に合わせた。
- ピッと期限に利用規約のページは無い（/terms/pitto-kigen は 404・アプリも参照していない）。
- 公開: `npm run deploy` 相当（build → wrangler deploy）済み。本番で 3ページ 200、ヘッダー5種、sitemap 438件すべて 200、375px で横はみ出しなし。コミット af59dd2、枝 lp-pricing-1124 を push 済み。
- 残り: 1.4.0 が公開されたら、節の「これから公開する版」の1文と各所の「1.4.0から」を外す。紹介画像を買い物リストに差し替えるかは未決。

## 2026-12-03 週次: 月謝管理アプリの選び方を公開
- `gessha-kanri-app-erabikata` の下書きを外して公開（publishedAt/updatedAt 2026-12-03）。アイキャッチは画像生成（文字「月謝の管理」「motytools」、後載せなしを記録で確認）。
- 他社5本とレッスン手帳を 12/3 に App Store で再確認: 最終更新日（おけいこ月謝帳 11/25・月謝袋アプリ 12/1・レッスン手帳 12/2）、月謝袋アプリのアプリ内購入名（プレミアム 買い切り2,800円など）、レッスン手帳の買い切り9,800円と回数券（1.0.10）を反映。
- 文中リンク: gessha-kanrihyo-excel の文末の noindex 比較記事宛てリンクを新記事宛てに差し替え。
- 残り: 下書き3本（gessha-kanri-hajimekata・shomikigen-kireru-mae-kotsu・yachin-kanri-hajimekata）はアイキャッチ未作成で draft のまま。gessha-kanrihyo-excel ほかのレッスン手帳の料金の記述に買い切り9,800円が未反映。
