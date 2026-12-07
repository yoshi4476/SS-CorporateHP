import Link from "@/components/Link";
import { Reveal } from "@/components/motion";
import { services, areas as PILLARS } from "@/lib/services";

// 事業の全体像（トップと事業一覧）。集客・経理と社内業務・補助金の3つの領域に事業を分け、
// 困りごと（各事業の challenges の先頭）から効く事業へつなぐ。事業データから描くので、事業を足せば図も増える。
// 補助金は単独で使うものではなく、業務の仕組み（受発注・会計ソフトなど）の導入費用を下げるために使う
// （services.ts の ai-subsidy・system-development の本文）。その関係だけを矢印で示す。集客の事業には引かない。
// 主役のシステム開発がある「経理・社内業務」だけ濃い地にして、3つの枠のうち最初に目が行くようにする（運用者「もっとデザインよく」2026-12-07）。
// 以前は事業名を同じ橙の丸ボタンで7つ並べていて、どれも同じ重さに見えた。今は困りごとの行全体を押せる入口にしている。

const TONE = {
  集客: { dark: false, num: "01", bar: "bg-aqua" },
  業務: { dark: true, num: "02", bar: "bg-gold-bright" },
  資金: { dark: false, num: "03", bar: "bg-gold" },
} as const;

export default function BusinessMap() {
  return (
    <figure aria-labelledby="business-map-caption" className="[word-break:auto-phrase]">
      <ul className="m-rail grid gap-5 lg:grid-cols-3 lg:items-stretch">
        {PILLARS.map((p, pi) => {
          const list = services.filter((s) => s.group === p.group);
          const t = TONE[p.group];
          return (
            <li key={p.group} className={`min-w-0 ${t.dark ? "max-md:order-first" : ""}`}>
              <Reveal
                delay={pi * 0.08}
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-6 md:p-8 ${
                  t.dark ? "bg-ink text-white shadow-lift" : "border border-line bg-raise shadow-card"
                }`}
              >
                <span aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${t.bar}`} />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-black leading-snug md:text-[1.7rem]">{p.name}</h3>
                    <p className={`mt-1.5 text-sm font-bold ${t.dark ? "text-gold-bright" : "text-gold-deep"}`}>{p.purpose}</p>
                  </div>
                  <span aria-hidden className={`num text-4xl font-black leading-none md:text-5xl ${t.dark ? "text-white/15" : "text-ink/10"}`}>
                    {t.num}
                  </span>
                </div>

                <ul className="mt-6 grid gap-3">
                  {list.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className={`group flex h-full flex-col gap-3 rounded-2xl border p-4 transition-colors md:p-5 ${
                          t.dark
                            ? "border-white/12 bg-white/[0.04] hover:border-gold-bright/70 hover:bg-white/[0.08]"
                            : "border-line bg-paper hover:border-pulse/40 hover:bg-mist"
                        }`}
                      >
                        <span className={`text-[14px] leading-7 ${t.dark ? "text-white/80" : "text-slate"}`}>「{s.challenges[0]}」</span>
                        <span className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2">
                            <span className="sr-only">効く事業：</span>
                            <span aria-hidden className={`text-xs font-bold ${t.dark ? "text-white/50" : "text-faint"}`}>効く事業</span>
                            <span className={`text-base font-black ${t.dark ? "text-white" : "text-pulse"}`}>{s.name}</span>
                          </span>
                          <span
                            aria-hidden
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5 ${
                              t.dark ? "bg-gold-bright text-ink" : "bg-pulse text-white"
                            }`}
                          >
                            <svg width="12" height="12" viewBox="0 0 14 14">
                              <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
                            </svg>
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {p.group === "資金" && (
                  <div className="mt-auto pt-5">
                    <div className="rounded-2xl border border-gold/30 bg-gold-tint p-5">
                      <p className="flex items-center gap-2 text-sm font-bold text-gold-deep">
                        <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden className="shrink-0 rotate-[-90deg] lg:rotate-0">
                          <path d="M16 6H3M7 1.5L2.5 6 7 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        経理・社内業務の導入にも使える
                      </p>
                      <p className="mt-2 text-sm leading-7 text-ink">
                        受発注ソフト・会計ソフトなど、業務の仕組みの導入はAI導入補助金の対象になる場合があります。制度の相談・助言・伴走支援も、同じチームで行います。
                      </p>
                    </div>
                  </div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
      {/* 3つの枠の下に、窓口がひとつであることを横いっぱいの帯で示す（以前は上の丸い札と枝分かれの線） */}
      <Reveal delay={0.2}>
        <p className="mt-5 rounded-2xl border border-line bg-raise px-6 py-4 text-center text-[15px] font-bold leading-7 text-ink">
          <span className="num mr-0.5 text-lg font-black text-pulse">{services.length}</span>つの事業を、
          <mark className="marker">窓口ひとつのチーム</mark>で担当します
        </p>
      </Reveal>
      <figcaption id="business-map-caption" className="sr-only">
        事業の全体像。集客・経理と社内業務・補助金の3つの領域に{services.length}つの事業があり、よくある困りごとから効く事業へつないでいます。補助金は、経理・社内業務の仕組みを導入する費用を抑えるために使います。
      </figcaption>
    </figure>
  );
}
