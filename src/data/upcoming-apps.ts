// まだ App Store で配信していない（審査中・審査前の）iPhoneアプリ。/guide/ の記事からだけ使う。
// 配信済みの台帳 src/data/apps.ts には載せない（/apps/ ハブ・LP同期・App Storeバッジの対象にしない）。
// - 紹介ページ（public/apps/<slug>/）は「近日公開」表示。記事の誘導ブロックも App Store へは張らず、紹介ページへのリンク1つだけ。
// - 配信が始まったら、ここから消して apps.ts に正式に登録する（記事の frontmatter `app:` はそのまま使える）。
// - 料金・無料の範囲は各紹介ページの料金表と同じ言葉で書く。
import { APPS, type AppCategoryId, type AppEntry } from './apps';

export interface UpcomingApp {
  slug: string;
  name: string;
  /** 一言（40字以内） */
  tagline: string;
  /** 主な機能（3つ） */
  features: string[];
  /** 料金の一行説明（紹介ページの料金表どおり） */
  pricing: string;
  lpPath: string;
  icon: string;
  icon512: string;
  category: AppCategoryId;
}

const icon = (slug: string) => `/app-icons/${slug}-256.webp`;
const icon512 = (slug: string) => `/app-icons/${slug}-512.png`;

export const UPCOMING_APPS: UpcomingApp[] = [
  {
    slug: 'chakujun-memo',
    name: '着順メモ',
    tagline: '半荘が終わったら着順を1回押すだけ。平均着順が貯まる麻雀の成績帳',
    features: [
      '平均着順（小数2桁）・トップ率・連対率・ラス回避率を自動で計算',
      '持ち点を入れれば、ウマ・オカに合わせた pt も出る',
      '店・ルール・同卓した相手・月ごとにくらべる（買い切り）',
    ],
    pricing: '記録・成績・バックアップは無料。くらべる・推移などは買い切り600円。',
    lpPath: '/apps/chakujun-memo/',
    icon: icon('chakujun-memo'),
    icon512: icon512('chakujun-memo'),
    category: 'hobby',
  },
  {
    slug: 'darts-renshu',
    name: '家練カウンター',
    tagline: '3本投げたら入った本数を1回押すだけ。家でのダーツ練習の記録帳',
    features: [
      'ブル率・マーク・カウントアップの平均を自動で計算',
      '今日の数字と「前の7日」の差がひと目で分かる',
      '推移は30日・3か月・全部で見られる',
    ],
    pricing: '記録・まとめ・推移・バックアップは無料。自分でメニューを組むのは買い切り480円。',
    lpPath: '/apps/darts-renshu/',
    icon: icon('darts-renshu'),
    icon512: icon512('darts-renshu'),
    category: 'hobby',
  },
  {
    slug: 'gomi-no-hi',
    name: 'ごみの日きっちり',
    tagline: '第2・第4、奇数週、隔週、年末年始の休みまで入るごみの日の通知',
    features: [
      '毎週・第n曜日・奇数週/偶数週・隔週・隔月・日付の6つの型',
      '年末年始の休みと振替を日付で足せる',
      '前の夜と当日の朝に「明日は 燃えるごみ」と通知',
    ],
    pricing: '通知・6つの型・休みと振替・バックアップは無料（ごみの種類は6つまで）。種類を増やすなどは買い切り480円。',
    lpPath: '/apps/gomi-no-hi/',
    icon: icon('gomi-no-hi'),
    icon512: icon512('gomi-no-hi'),
    category: 'life',
  },
  {
    slug: 'keshitemonaru',
    name: '消しても鳴るタイマー',
    tagline: '音楽を止めずに合図を重ね、画面を消しても鳴らす運動タイマー',
    features: [
      '運動・休憩・回数を入れて「はじめる」を押すだけ',
      '準備・セット間の休憩・くり返しを自由に組める',
      '3・2・1の合図と振動。月額なし',
    ],
    pricing: 'タイマーと鳴らし方は無料（組み方の保存は5つまで）。保存の無制限・読み上げなどは買い切り500円。',
    lpPath: '/apps/keshitemonaru/',
    icon: icon('keshitemonaru'),
    icon512: icon512('keshitemonaru'),
    category: 'hobby',
  },
  {
    slug: 'atarigoyomi',
    name: '弓道 中り暦',
    tagline: '立ちごとに中り・外れを押すだけ。開けば今月の的中率が出ている的中帳',
    features: [
      '今月・日ごと・月ごとの的中率を、射数の合計から計算',
      '4射目で立ちが閉じ、皆中・残念を自動で数える',
      '暦で日ごとの的中率、CSVと月の成績表PDFの書き出し',
    ],
    pricing: '記録・月の成績表・書き出しは無料。好きな2つの月をくらべるなどは買い切り480円。',
    lpPath: '/apps/atarigoyomi/',
    icon: icon('atarigoyomi'),
    icon512: icon512('atarigoyomi'),
    category: 'hobby',
  },
  {
    slug: 'trip-nenpi',
    name: 'トリップ燃費',
    tagline: 'トリップ・量・金額を入れるだけ。継ぎ足しが混ざっても狂わない燃費帳',
    features: [
      '継ぎ足し・入れ忘れがあっても満タン法で正しく計算',
      '「トリップがここまで来たら給油」の目安を1つの数字で',
      'オイル・チェーンなどの交換時期を距離か月の早い方で',
    ],
    pricing: '乗り物1台の給油・燃費・目安・バックアップ・CSVは無料。2台目からは買い切り600円。',
    lpPath: '/apps/trip-nenpi/',
    icon: icon('trip-nenpi'),
    icon512: icon512('trip-nenpi'),
    category: 'life',
  },
  {
    slug: 'bowlinghitooshi',
    name: 'ボウリング ひと押し帳',
    tagline: '1投ごとに倒した本数を1回押すだけ。アベレージが自動でたまるスコア帳',
    features: [
      'ストライクは X、スペアは ／ を1回。点は規則どおり自動で計算',
      '今日と今月のアベレージ・シリーズ・ストライク率・スペア率',
      'ボールは何個でも。ボールごとのアベレージと手入れまでの残り',
    ],
    pricing: '記録・アベレージ・率・マイボール・書き出し・バックアップは無料。くわしい分析は買い切り600円。',
    lpPath: '/apps/bowlinghitooshi/',
    icon: icon('bowlinghitooshi'),
    icon512: icon512('bowlinghitooshi'),
    category: 'hobby',
  },
  {
    slug: 'ketsuatsu-techo',
    name: '血圧棒グラフ手帳',
    tagline: '家で測った血圧を朝晩2回ずつ残す帳面。上と下を1本の棒で結ぶグラフと紙の手帳と同じ表',
    features: [
      '大きな数字キーで 上→下→脈 と打つだけ。朝晩2回の平均は自動',
      '上と下を結ぶ棒のグラフ（朝は塗り・晩は白抜き）と1か月の表',
      '病院に見せる A4 1枚の PDF。バックアップと CSV も無料',
    ],
    pricing: '1人分は記録・グラフ・表・PDF・バックアップまで全部無料。家族の2人目からは買い切り800円。',
    lpPath: '/apps/ketsuatsu-techo/',
    icon: icon('ketsuatsu-techo'),
    icon512: icon512('ketsuatsu-techo'),
    category: 'life',
  },
  {
    slug: 'pet-tsuin',
    name: 'ペット通院メモ',
    tagline: '持病や高齢の犬・猫の通院の帳面。前回の受診からの体重・お薬・様子を1画面にまとめて先生に見せる',
    features: [
      '前回の受診から今日までの体重の変化・お薬を飲ませた回数・様子を1画面に',
      'そのまま先生に見せる・A4 の PDF にして送る・印刷する',
      'お薬は○を押すだけ。なくなる日・次の通院・ワクチンもお知らせ',
    ],
    pricing: '1匹は記録・先生に見せる・PDF・バックアップまで全部無料。2匹目からは買い切り980円。',
    lpPath: '/apps/pet-tsuin/',
    icon: icon('pet-tsuin'),
    icon512: icon512('pet-tsuin'),
    category: 'life',
  },
  {
    slug: 'netsu-memo',
    name: '熱の経過メモ',
    tagline: '家族が熱を出したときの体温とお薬の時刻の記録帳。前回の熱の線と重ねて、前は何日目に下がったかを見返す',
    features: [
      '体温は数字のボタンで。熱が出てから下がるまでを西暦つきで残す（今年◯回）',
      '今回の熱の線に、前回の熱の線を発熱からの時間で重ねる',
      '先生に見せる1枚を画像・PDF に。お薬は決めた間隔がたつ時刻を計算するだけ（助言はしない）',
    ],
    pricing: '家族2人は記録・先生に見せる1枚・バックアップまで全部無料。3人目からは買い切り480円。',
    lpPath: '/apps/netsu-memo/',
    icon: icon('netsu-memo'),
    icon512: icon512('netsu-memo'),
    category: 'life',
  },
];

export const UPCOMING_SLUGS = UPCOMING_APPS.map((a) => a.slug);

export function findUpcomingApp(slug: string): UpcomingApp | undefined {
  return UPCOMING_APPS.find((a) => a.slug === slug);
}

/** 記事の `app:` から、配信済みか近日公開かを見分けて返す */
export type GuideApp =
  | { upcoming: false; app: AppEntry }
  | { upcoming: true; app: UpcomingApp };

export function getGuideApp(slug: string): GuideApp {
  const released = APPS.find((a) => a.slug === slug);
  if (released) return { upcoming: false, app: released };
  const up = findUpcomingApp(slug);
  if (up) return { upcoming: true, app: up };
  throw new Error(`Unknown app slug: ${slug}`);
}

/** 近日公開のアプリの記事の下に出す「ほかのアプリ」（配信済みだけ。同じカテゴリを先に） */
export function releasedAppsFor(category: AppCategoryId, limit = 3): AppEntry[] {
  const same = APPS.filter((a) => a.category === category);
  const rest = APPS.filter((a) => a.category !== category);
  return [...same, ...rest].slice(0, limit);
}
