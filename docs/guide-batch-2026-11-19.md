# /guide/ 記事 2026-11-19 第1弾（新アプリ6本×2本＝12本）

公開日 publishedAt 2026-11-19。未デプロイ（`npm run deploy` は実行していない）。
アプリはどれも App Store 公開前なので、`src/data/upcoming-apps.ts`（近日公開の台帳）に登録し、記事の誘導は紹介ページ `/apps/<slug>/` へのリンク1つだけ（App Store バッジ・記事末尾の誘導ブロック・apple-itunes-app は出さない）。配信が始まったら upcoming-apps.ts から apps.ts へ移す。

## 検索語の取り方
- Google の入力候補（suggestqueries.google.com、client=firefox・hl=ja・gl=jp）。2026-11-19 20時ごろ取得。Yahoo は使っていない。
- 取得した語と結果: `data/guide-batch-2026-11-19/q.txt`・`data/guide-batch-2026-11-19/google-suggest-2026-11-19.json`

## 記事一覧

| # | URL | 題名 | ねらう言葉 | 主な出典 | アイキャッチ |
|---|---|---|---|---|---|
| 1 | /guide/mahjong-heikin-chakujun/ | 麻雀の平均着順の計算方法と目安｜2.50が基準になる理由と何半荘で信じてよいか | 麻雀 平均着順 計算 目安 | 計算のみ（着順メモ SPEC §6 の手計算と一致。ぶれの幅は各着順1/4の仮定で自作計算） | public/guide/mahjong-heikin-chakujun/eyecatch.webp |
| 2 | /guide/mahjong-top-rentai-rasukaihi/ | トップ率・連対率・ラス回避率の計算方法と読み方｜平均着順とのつながりも | ラス回避率 計算 | 計算のみ（平均着順＝4−3つの率の和 を検算） | public/guide/mahjong-top-rentai-rasukaihi/eyecatch.webp |
| 3 | /guide/darts-bull-ritsu/ | ダーツのブル率の計算方法｜家練習で数えるときの決め方と、数字のぶれの目安 | ブル率 計算 | 家練カウンター SPEC §6・報告書 newapp-darts §6（各社名は書かない） | public/guide/darts-bull-ritsu/eyecatch.webp |
| 4 | /guide/darts-countup-ppr/ | カウントアップの平均とPPRの関係｜1ラウンド・1本の平均点の出し方と早見表 | カウントアップ ppr | 同上 | public/guide/darts-countup-ppr/eyecatch.webp |
| 5 | /guide/gomi-dai2-dai4-kakushu/ | ごみの日の「第2・第4」「隔週」「奇数週」の違い｜第5週がある月の数え方 | 奇数週 偶数週 数え方 | 実際の暦で検算（ごみの日きっちり SPEC §5.5）、鹿児島市よくある質問（第5の書き方の例） | public/guide/gomi-dai2-dai4-kakushu/eyecatch.webp |
| 6 | /guide/gomi-nenmatsu-nenshi/ | 年末年始のごみ収集の休みと振替の調べ方｜去年と同じ日に出すとまちがえる理由 | 年末年始 ごみ収集 | 暦の検算のみ（特定の自治体の日程は書いていない） | public/guide/gomi-nenmatsu-nenshi/eyecatch.webp |
| 7 | /guide/interval-byousu-kimekata/ | インターバルトレーニングの秒数の決め方｜運動と休憩の比と合計時間の計算 | インターバルトレーニング 秒数 | コクラン日本語要約（HIIT）、厚生労働省「身体活動・運動の推進」。時間の計算は消しても鳴るタイマー SPEC §6.3 と一致 | public/guide/interval-byousu-kimekata/eyecatch.webp |
| 8 | /guide/iphone-timer-naranai/ | iPhoneのタイマーの音が鳴らないときの確かめ方｜画面を消すと鳴らないアプリがある理由 | iphone タイマー 音が鳴らない | Apple サポート（タイマー・アラーム・消音・集中モード）、Apple Developer Forums thread 685525 | public/guide/iphone-timer-naranai/eyecatch.webp |
| 9 | /guide/kyudo-tekichuritsu/ | 弓道の的中率の計算方法｜立ちごとの率を平均してはいけない理由 | 弓道 的中率 計算 | 全日本弓道連盟「弓道競技規則」第15・17・22・25・30条（kyudo-tekichu/research/terms.md） | public/guide/kyudo-tekichuritsu/eyecatch.webp |
| 10 | /guide/kyudo-kaichu-zannen/ | 弓道の皆中・羽分け・残念とは｜立ちの結果の呼び方と、的中率から見た起こりやすさ | 弓道 皆中 羽分け 残念 | 同規則、コトバンク（精選版 日本国語大辞典）「皆中」。羽分け・0中の呼び方は地域差ありと明記 | public/guide/kyudo-kaichu-zannen/eyecatch.webp |
| 11 | /guide/mantanhou-nenpi/ | 満タン法の燃費の計算方法｜継ぎ足し給油が混ざったときの正しい出し方 | 満タン法 計算 継ぎ足し | 計算のみ（トリップ燃費 SPEC §6 の手計算と一致） | public/guide/mantanhou-nenpi/eyecatch.webp |
| 12 | /guide/bike-kyuyu-meyasu/ | 燃料計の無いバイクの給油の目安｜トリップメーターで「ここまで来たら給油」を決める | 燃料計 ない バイク 給油 目安 | 道路交通法第75条の10（e-Gov 法令API で条文確認）、トリップ燃費 SPEC §6 | public/guide/bike-kyuyu-meyasu/eyecatch.webp |

出典の確認日はすべて 2026-11-19。

## アイキャッチ
- 画像生成で1本1枚（実写風・文字は題材の短い言葉と「motytools」だけ）。指示文と元画像・12枚の一覧（montage.png）は非公開側 `deskclaude/projects/app-articles/eyecatch/batch-2026-11-19/`。
- 置いたのは `node scripts/place-guide-eyecatch.mjs`（1200x630・WebP・34〜155KB）。生成ログに文字の後載せ（ImageDraw の text）は無し（一覧作りの行だけで、完成画像には使っていない）。

## 検品
- 無作為3本（iphone-timer-naranai・kyudo-tekichuritsu・kyudo-kaichu-zannen）を読み直し。見つけた種類「根拠の無い『いちばん多い』『多くの』『ふつう』『比べて大きい』」を12本全部で探して直した（9か所）。
- 375px 幅で表の横はみ出しを測り、列の多い表を組み直した（6本）。
- 1記事あたり表は3つまで、`[[app]]` 1回、本文の紹介ページリンク1つ、App Store リンク0。
