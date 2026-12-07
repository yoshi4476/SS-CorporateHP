import Link from "@/components/Link";
import { Reveal } from "@/components/motion";
import { SectionHead } from "@/components/ui";

// システム開発のページを「大阪のシステム開発会社」の拠点にするための節（構成の見直し案 2段目・2026-12-07）。
// 文はどれも services.ts の system-development・ai-subsidy に既にある事実から書く（新しい数字・約束を足さない）。
// 3つの分野は、3段目で子のページ（業務システム・AI・製造業）を作ったら、そこへのリンクに替える。

const DOMAINS = [
  {
    name: "業務システム",
    words: "受発注・顧客管理・在庫・勤怠・予約",
    body: "Excelや紙、複数のツールに分かれた情報を一か所に集め、入力を一度で済むようにします。現場が入力し続けられる画面から設計します。",
  },
  {
    name: "AIを組み込んだ開発",
    words: "要約・分類・自動応答",
    body: "AIに任せる部分と確実さが要る部分を分けて設計し、作る量を減らします。当社の「AIO（SEO）対策エージェント」も、AIを組み込んで自社で動かしています。",
  },
  {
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
                  <Link
                    href="/contact"
                    data-entry-s="system-development"
                    data-cta={`sysdev_domain_${i + 1}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-pulse hover:underline"
                  >
                    この分野で相談する
                    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                      <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </Link>
                </div>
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
