/**
 * Webサイト健康診断（11分野・67項目）。判定と画面は AI集客ラボと同じ部品（public/site-health/。元は管制塔の
 * site/js/site-health.js ほか）で、診断の API も AI集客ラボ（https://ai.7senses.co.jp）を呼ぶ。
 * ヘッダー・フッター・トップ・集客の事業ページ・相談の完了画面の「無料セルフチェック」に同じ名前で並べる。
 */
export const SITE_HEALTH = {
  name: "Webサイト健康診断（11分野・67項目）",
  spec: "URLだけ・その場で判定",
  body: "セキュリティ・表示速度・スマホ対応・AIO・SEO・メール・法令の表示まで、11分野をURLだけで診断します。全67項目の詳しい版のレポートも無料で申し込めます。",
  href: "/tools/site-health",
  sample: "/tools/site-health/sample",
  pdf: "/docs/site-health-sample.pdf",
  provider: "セブンセンシズ株式会社",
} as const;
