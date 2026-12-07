import Link from "@/components/Link";
import { Reveal } from "@/components/motion";
import { SectionHead } from "@/components/ui";

// システム開発のページを「大阪のシステム開発会社」の拠点にするための節（構成の見直し案 2段目・2026-12-07）。
// 文はどれも services.ts の system-development・ai-subsidy に既にある事実から書く（新しい数字・約束を足さない）。
// 3つの分野は、子のページ（業務システム・AI・製造業。src/lib/sysdevChildren.ts）へつなぐ。相談のリンクも残す（リンクを減らさない）。

const DOMAINS = [
  {
    slug: "business-system",
    name: "業務システム",
    words: "受発注・顧客管理・在庫・勤怠・予約",
    body: "Excelや紙、複数のツールに分かれた情報を一か所に集め、入力を一度で済むようにします。現場が入力し続けられる画面から設計します。",
  },
  {
    slug: "ai",
    name: "AIを組み込んだ開発",
    words: "要約・分類・自動応答",
    body: "AIに任せる部分と確実さが要る部分を分けて設計し、作る量を減らします。当社の「AIO（SEO）対策エージェント」も、AIを組み込んで自社で動かしています。",
  },
  {
    slug: "manufacturing",
    name: "製造業・卸売業の業務",
    words: "受発注・在庫・原価",
    body: "紙とFAXでのやりとりをシステムに置き換えます。受発注ソフトなど既製のソフトで足りる部分は、AI導入補助金の対象になる場合があります。",
  },
];

export function SysdevDomains() {
  return (
    <section id="domains" className="scroll-mt-24 bg-mist py-20 md:py-24" aria-labelledby="domains-heading" data-area="作れるもの" data-area-id="domains">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          id="domains-heading"
          title="作れるもの"
          lead="大阪の開発会社です。相談はオンラインで承ります。==市販のツールで足りるなら、作らずにそちらをおすすめします。=="
        />
        <ul className="m-rail mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
          {DOMAINS.map((d, i) => (
            <li key={d.name}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card md:p-7">
                  <h3 className="text-xl font-black leading-snug">{d.name}</h3>
                  <p className="mt-1.5 text-sm font-bold text-gold-deep">{d.words}</p>
                  <p className="mt-4 text-[15px] leading-[1.9] text-slate">{d.body}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
                    <Link
                      href={`/services/system-development/${d.slug}`}
                      data-cta={`sysdev_domain_page_${i + 1}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-pulse px-5 py-2.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                    >
                      詳しく見る
                      <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                        <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    </Link>
                    <Link
                      href="/contact"
                      data-entry-s="system-development"
                      data-cta={`sysdev_domain_${i + 1}`}
                      className="text-sm font-bold text-pulse underline-offset-4 hover:underline"
                    >
                      この分野で相談する
                    </Link>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// 相談の前に自分で使える軽い入口（構成の見直し案 3段目）。どれも登録不要で、答えや入力はどこにも送らない
export const SYSDEV_TOOLS = [
  { href: "/tools/sysdev-check", name: "作るか、市販で足りるか", kind: "5問の診断", body: "5つの問いに「はい・いいえ」で答えると、作る・市販で足りる・一部だけ作る、の目安が出ます。" },
  { href: "/tools/sysdev-sheet", name: "要件の整理シート", kind: "PDF・登録不要", body: "対象の業務・今のやり方・困りごと・つなぎたい先を、相談や見積もりの前に1枚に書き出せます。" },
  { href: "/tools/sysdev-estimate", name: "見積もりを比べるときの確認表", kind: "確認表・印刷できます", body: "範囲・保守・追加の費用・権利など、見積書に書いてあるかを会社ごとに確かめる12の項目です。" },
];

export function SysdevTools({ from, tone = "mist" }: { from: string; tone?: "mist" | "white" }) {
  return (
    <section id="tools" className={`scroll-mt-24 py-16 md:py-20 ${tone === "mist" ? "bg-mist" : ""}`} aria-labelledby="tools-heading" data-area="相談の前に使える道具" data-area-id="tools">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          id="tools-heading"
          title="相談の前に使える道具"
          lead="どれも無料・登録不要です。==相談の前に整理しておくと、概算が早く正確になります==。"
        />
        <ul className="m-rail mt-10 grid gap-5 md:grid-cols-3">
          {SYSDEV_TOOLS.filter((t) => t.href !== from).map((t, i) => (
            <li key={t.href}>
              <Reveal delay={i * 0.06} className="h-full">
                <Link
                  href={t.href}
                  data-entry-from={from}
                  data-cta={`sysdev_tool_${i + 1}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition-colors hover:border-pulse/40 md:p-7"
                >
                  <span className="text-xs font-bold text-gold-deep">{t.kind}</span>
                  <span className="mt-2 text-lg font-black leading-snug text-ink">{t.name}</span>
                  <span className="mt-3 text-[14px] leading-7 text-slate">{t.body}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-pulse">
                    使ってみる
                    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const COST_DRIVERS = [
  { t: "作る範囲", b: "画面と機能の数。最初から全部を作らず、日々の業務が回る最小の範囲から始められます。" },
  { t: "つなぐ先", b: "今お使いのツールや会計ソフトと連携するか。つなぐほど二度打ちは減り、作る量は増えます。" },
  { t: "稼働後の保守", b: "監視・改修・機能追加をどこまで含めるか。契約の前に、どこまでが保守の範囲かをお示しします。" },
];
const COST_SAVERS = [
  "市販のツールで足りる部分は、作らない",
  "最小の構成で先に動かし、使ってから足す",
  "既製のソフトで足りる部分は、AI導入補助金を使う（作り込む開発は対象外）",
];

export function SysdevCost() {
  return (
    <section id="cost" className="scroll-mt-24 py-20 md:py-24" aria-labelledby="cost-heading" data-area="費用の考え方" data-area-id="cost">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead
          id="cost-heading"
          title="費用の考え方"
          lead="費用は、要件を伺ってから概算と期間をお出しします。==何で決まり、どう抑えるか==を先にお伝えします。"
        />
        <div className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="rounded-2xl border border-line bg-white p-6 shadow-card md:p-8">
            <h3 className="text-lg font-black">費用が決まるもの</h3>
            <dl className="mt-4 grid gap-4">
              {COST_DRIVERS.map((d) => (
                <div key={d.t} className="border-t border-line pt-4">
                  <dt className="font-bold">{d.t}</dt>
                  <dd className="mt-1 text-[15px] leading-[1.9] text-slate">{d.b}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl bg-ink p-6 text-white shadow-lift md:p-8">
            <h3 className="text-lg font-black">費用を抑える3つの手</h3>
            <ol className="mt-4 grid gap-3">
              {COST_SAVERS.map((s, i) => (
                <li key={s} className="flex gap-3 text-[15px] leading-[1.8]">
                  <span className="num shrink-0 font-bold text-gold-bright">0{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/contact"
              data-entry-s="system-development"
              data-cta="sysdev_cost_contact"
              className="mt-7 inline-flex rounded-full bg-gold-bright px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              概算を無料で相談する
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
