/**
 * 「作るか、市販で足りるか」の5問の診断（/tools/sysdev-check）。構成の見直し案 3段目の軽い入口。
 * 問いと根拠の言葉は、システム開発の事業ページ（services.ts の useCase・insights・faq）にある判断の軸だけから作る。
 * 金額・期間・効果の約束はここで足さない。クライアントでも読むため、node:fs を使うモジュールを import しない。
 */

export const TOOL_ID = "sysdev-check";
export const PATH = "/tools/sysdev-check";

export type Question = { id: string; q: string; note?: string; ifYes: string };

export const QUESTIONS: Question[] = [
  {
    id: "unique",
    q: "業務の進め方が自社独自で、市販のツールの流れに合わせると現場が困りますか？",
    ifYes: "業務をツールに合わせられない部分は、作る候補です。合わせられる部分まで作る必要はありません。",
  },
  {
    id: "retype",
    q: "同じ情報を、2つ以上のツールやExcelに打ち直していますか？",
    ifYes: "ツールの間をつなぐだけで済む場合があります。全部を作り直す前に、今のツールをつなげるかを確かめます。",
  },
  {
    id: "tried",
    q: "市販のツールを試したものの、足りない機能があって使うのをやめたことがありますか？",
    note: "試したことが無いなら「いいえ」です。まず試す価値があります。",
    ifYes: "足りなかった機能が何かが、作る範囲を決める材料になります。その機能だけを足す形も考えられます。",
  },
  {
    id: "person",
    q: "担当者しか触れないExcelや手順があり、その人が休むと業務が止まりますか？",
    ifYes: "手順を仕組みにして、誰が入力しても同じ結果になる形にできます。",
  },
  {
    id: "long",
    q: "その業務は、この先も長く今の形で続きそうですか？",
    note: "業務の形がすぐ変わりそうなら、作るより市販のツールで様子を見るほうが安く済みます。",
    ifYes: "長く使う業務ほど、作る費用を使う期間で割ったときの負担が軽くなります。",
  },
];

export type ResultKey = "build" | "mix" | "buy";

export type NextLink = { href: string; title: string };

export const RESULTS: Record<ResultKey, { title: string; body: string; next: NextLink[] }> = {
  build: {
    title: "作る価値がある部分がありそうです",
    body: "市販のツールに合わない業務と、ツールの間の打ち直しが重なっています。とはいえ全部を作る必要はありません。市販で足りる部分を除き、いちばん手間のかかる1つの業務から、最小の構成で作るのがおすすめです。",
    next: [
      { href: "/tools/sysdev-sheet", title: "要件の整理シート（PDF・登録不要）で、作る範囲を書き出す" },
      { href: "/services/system-development/business-system", title: "業務システム開発で作れるもの" },
      { href: "/tools/sysdev-estimate", title: "見積もりを比べるときの確認表" },
    ],
  },
  mix: {
    title: "市販のツール＋一部だけ作る、が合いそうです",
    body: "大半は市販のツールで足りる可能性があります。足りない部分だけを作る、ツールの間をつなぐだけにする、という選び方で費用を抑えられます。どこまでを市販にするかの切り分けから相談できます。",
    next: [
      { href: "/services/system-development#cost", title: "費用の考え方と、費用を抑える3つの手" },
      { href: "/tools/sysdev-sheet", title: "要件の整理シート（PDF・登録不要）" },
      { href: "/services/ai-subsidy", title: "既製のソフトに使えるAI導入補助金" },
    ],
  },
  buy: {
    title: "まずは市販のツールで足りそうです",
    body: "今は作らずに、市販のツールを試すのがおすすめです。受発注ソフト・会計ソフトなど事務局に登録された既製のソフトは、AI導入補助金の対象になる場合があります。試して足りない所が見えたら、その部分だけを作る相談ができます。",
    next: [
      { href: "/services/ai-subsidy", title: "既製のソフトに使えるAI導入補助金" },
      { href: "/services/system-development", title: "システム開発のページ（作らない提案も含めて）" },
    ],
  },
};

/** 「はい」の数で分ける。5問すべて同じ重みで、どれか1問で決まらないようにする */
export function resultOf(yes: number): ResultKey {
  if (yes >= 4) return "build";
  if (yes >= 2) return "mix";
  return "buy";
}

/** 来たページのパス（トップ・事業ページ・子のページ・記事）。それ以外の値は計測に混ぜない */
export function fromPath(search: string): string {
  const v = new URLSearchParams(search).get("from") ?? "";
  return /^\/(?:(?:blog|services)\/[a-z0-9-]+(?:\/[a-z0-9-]+)?)?$/.test(v) ? v : "";
}
