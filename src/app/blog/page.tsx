import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import BlogList from "@/components/BlogList";
import ResearchBand from "@/components/ResearchBand";
import { Reveal, CountUp } from "@/components/motion";
import { SectionHead } from "@/components/ui";

// 用語カードの写真（写真の棚から。生成したイメージ写真）
const TERM_PHOTO: Record<string, string> = {
  経理BPO: "/images/shelf/outsource-1.webp",
  記帳代行: "/images/shelf/bookkeeping-1.webp",
  電子帳簿保存法: "/images/shelf/efiling-1.webp",
  インボイス制度: "/images/shelf/invoice-1.webp",
};
import { posts, displayDate, thumbOf } from "@/lib/blog";
import { themes } from "@/lib/themes";
import { keywords, facts, problems, glossary, steps, sheet } from "@/lib/bpo";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { readingLinks } from "@/lib/reading";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  // 2026-12-07 からシステム開発の記事も載せる（運用者「新しい記事はシステム開発だけ」）。経理BPOの記事はそのまま残す
  title: "経理BPO・システム開発ブログ｜外注と開発の判断に使う実務メディア",
  description:
    "記帳・請求・給与計算といった経理業務の外注と、業務システム・Webアプリの開発を、中小企業の実務目線で解説するメディアです。経理代行の費用相場や依頼先の選び方、システム開発の費用の目安・見積もりの見方・開発会社の選び方を載せています。",
  path: "/blog",
});

export default function BlogPage() {
  const [lead, ...rest] = posts;
  // クライアントに渡すのは表示に使う項目だけ。本文HTMLは巨大なので含めない
  const listItems = rest.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    categoryName: p.categoryName,
    date: p.date,
    dateLabel: displayDate(p.date),
    readingMinutes: p.readingMinutes,
    ...(thumbOf(p) ? { eyecatch: thumbOf(p) } : {}),
  }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "トップ", path: "/" },
            { name: "経理BPO・システム開発ブログ", path: "/blog" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "経理BPO・システム開発ブログ",
            description:
              "経理業務の外注と、業務システムの開発を、中小企業の実務目線で解説するメディア",
            url: `${site.url}/blog`,
            publisher: { "@id": `${site.url}/#organization` },
            blogPost: posts.slice(0, 10).map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              datePublished: p.date,
              url: `${site.url}/blog/${p.slug}`,
            })),
          },
        ]}
      />

      {/* 看板 */}
      <section className="relative overflow-hidden pt-16 md:pt-20">
        <div aria-hidden className="grid-field absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 45% 55% at 85% 25%, rgb(28 63 124 / 0.07), transparent 62%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block"
          style={{ maskImage: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.85) 40%, #000 100%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.85) 40%, #000 100%)" }}
        >
          <Image src="/images/svc/keiri-bpo-1.webp" alt="請求書の束と画面の会計ソフトを照らし合わせる経理の担当のイメージ" fill priority sizes="52vw" className="object-cover opacity-90" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-14 md:pb-20 md:pt-20">
          <Reveal>
            <span aria-hidden className="mb-6 block h-1.5 w-20 rounded-full bg-gradient-to-r from-pulse to-aqua" />
            <p className="eyebrow">経理BPO・システム開発ブログ</p>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-[1.3] md:text-5xl">
              業務は、止められない。
              <br />
              でも、抱え込む必要はない。
            </h1>
            <p className="mt-8 max-w-2xl text-[15px] leading-[1.9] text-slate md:text-base">
              記帳・請求・給与計算の外注と、手作業を仕組みに置き換えるシステム開発。
              <mark className="marker">外に出す範囲・作る範囲と、社内に残す線引き</mark>
              を、中小企業の実務目線でまとめているメディアです。
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* 相談はまだ重い。持ち帰れるものを先に置く */}
              <a
                href={sheet.href}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-pulse px-9 py-4 text-center text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden>
                  <path d="M8 1.5v9M4.5 7.5L8 11l3.5-3.5M2 13.5h12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                棚卸しシートを無料で受け取る
              </a>
              <Link
                href="/services/keiri-bpo"
                className="rounded-full border border-line-strong px-8 py-4 text-center text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
              >
                経理BPOのサービスを見る
              </Link>
              <Link
                href="/services/system-development"
                className="rounded-full border border-line-strong px-8 py-4 text-center text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
              >
                システム開発のサービスを見る
              </Link>
              <Link
                href="#latest"
                className="group inline-flex items-center justify-center gap-2 px-2 py-3 text-sm font-bold text-ink transition-colors hover:text-pulse"
              >
                まずは記事を読む
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="text-pulse transition-transform group-hover:translate-y-0.5">
                  <path d="M7 2v9M3.5 7.5L7 11l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* キーワード帯 */}
        <div aria-hidden className="overflow-hidden border-y border-line bg-raise/80 py-3.5">
          <div className="flex">
            <div className="animate-marquee flex shrink-0 items-center">
              {[...keywords, ...keywords].map((k, i) => (
                <span key={i} className="flex shrink-0 items-center whitespace-nowrap">
                  <span className="text-[0.78rem] font-bold text-ink">{k}</span>
                  <span className="mx-7 h-3 w-px bg-line-strong" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 実績タイル */}
      <section className="border-b border-line py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 xl:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.07}>
              <div className="border-l-2 border-pulse pl-5">
                <p className="leading-none">
                  <span className="num text-3xl font-bold text-ink md:text-4xl">
                    {/^[\d,]+$/.test(f.value) ? (
                      <CountUp value={Number(f.value.replaceAll(",", ""))} />
                    ) : (
                      f.value
                    )}
                  </span>
                  {f.suffix && <span className="ml-1 text-base font-bold text-pulse">{f.suffix}</span>}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate">{f.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 読者の状態 */}
      <section className="py-20 md:py-28" aria-labelledby="problem-heading">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            title="こんな状態になっていませんか"
            lead="経理は、動いているうちは問題として表に出ません。==止まってから気づく==のがこの領域です。"
          />
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal className="lg:sticky lg:top-28">
              <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                <Image src="/images/shelf/staffing-1.webp" alt="書類に追われる経理担当者のイメージ" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
              </figure>
              <p className="mt-3 text-xs text-slate">※ 写真はイメージです。</p>
            </Reveal>
          <div className="grid gap-4">
            {problems.map((p, i) => (
              <Reveal key={p} delay={(i % 2) * 0.07}>
                <div className="flex items-start gap-4 rounded-2xl border border-line bg-raise p-6 shadow-card">
                  <span aria-hidden className="num mt-0.5 shrink-0 text-xs font-bold text-pulse">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-7">{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* 用語集 */}
      <section className="border-y border-line bg-mist py-20 md:py-28" aria-labelledby="glossary-heading">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            title="30秒でわかる、4つの用語"
            lead="このメディアで繰り返し出てくる言葉です。ここだけ押さえれば記事が読めます。"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {glossary.map((g, i) => (
              <Reveal key={g.term} delay={(i % 4) * 0.07}>
                <article className="h-full overflow-hidden rounded-2xl border border-line bg-raise shadow-card">
                  {TERM_PHOTO[g.term] && (
                    <figure className="relative aspect-[16/10]">
                      <Image src={TERM_PHOTO[g.term]} alt={`${g.term}のイメージ`} fill sizes="(min-width: 1280px) 300px, 50vw" className="object-cover" />
                    </figure>
                  )}
                  <div className="p-6">
                  <p className="text-lg font-bold text-pulse">{g.term}</p>
                  <p className="font-data mt-1 text-xs text-slate">{g.en}</p>
                  <p className="mt-4 text-sm leading-7 text-slate">{g.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 記事 */}
      <section id="latest" className="scroll-mt-24 py-20 md:py-28" aria-labelledby="latest-heading">
        <div className="mx-auto max-w-7xl px-5">
          {/* 新着順だけでは、同じ困りごとの記事を続けて読めない */}
          <SectionHead title="テーマから探す" />
          <ul className="mt-8 flex flex-wrap gap-3">
            {themes.map((t) => (
              <li key={t.slug}>
                <Link href={`/blog/theme/${t.slug}`} className="tap inline-block rounded-full border border-line-strong bg-raise px-5 py-2.5 text-sm font-bold hover:border-pulse hover:text-pulse">
                  {t.name}<span className="num ml-1.5 text-xs text-slate">{t.count}</span>
                </Link>
              </li>
            ))}
          </ul>
          {/* 比較表・用語集・調査は記事から作ったまとめ。どこからもリンクが無く孤立していた */}
          <p className="mb-16 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="font-bold text-slate">ほかの探し方</span>
            {readingLinks()
              .filter((r) => r.href !== "/blog/theme")
              .map((r) => (
                <Link key={r.href} href={r.href} className="tap font-bold text-pulse underline-offset-4 hover:underline">
                  {r.label}
                </Link>
              ))}
          </p>
          <SectionHead title="新着記事" />


          {posts.length === 0 ? (
            <p className="mt-10 rounded-2xl border border-line bg-raise px-6 py-12 text-center text-sm text-slate">
              記事の準備中です。まもなく公開します。
            </p>
          ) : (
            <>
              <Reveal delay={0.1}>
                <Link
                  href={`/blog/${lead.slug}`}
                  className="group mt-8 grid overflow-hidden rounded-3xl border border-line bg-raise shadow-card transition-colors hover:border-pulse/40 lg:grid-cols-[1.1fr_1fr]"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden bg-mist lg:aspect-auto lg:min-h-[320px]">
                    {thumbOf(lead) ? (
                      <Image
                        src={thumbOf(lead)!}
                        alt={`${lead.title}のアイキャッチ画像`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span aria-hidden className="grid-field absolute inset-0" />
                    )}
                  </span>
                  <span className="flex flex-col justify-center p-7 md:p-10">
                    <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="rounded-full bg-pulse/10 px-3 py-1 text-xs font-bold text-pulse">
                        {lead.categoryName}
                      </span>
                      <time dateTime={lead.date} className="num text-xs text-slate">
                        {displayDate(lead.date)}
                      </time>
                      <span className="num text-xs text-slate">約{lead.readingMinutes}分</span>
                    </span>
                    <span className="mt-4 block text-xl font-black leading-relaxed group-hover:text-pulse md:text-3xl">
                      {lead.title}
                    </span>
                    <span className="mt-4 block text-[15px] leading-[1.9] text-slate">{lead.description}</span>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-pulse">
                      続きを読む
                      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform group-hover:translate-x-1">
                        <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    </span>
                  </span>
                </Link>
              </Reveal>

              <BlogList items={listItems} />
            </>
          )}
        </div>
      </section>

      {/* 調査の要点（記事から作った問いを、AIに聞いた結果）。一覧を見終えた人に、記事とは別の入口として出す */}
      <ResearchBand />

      {/* このメディアについて + 活用ステップ */}
      <section className="relative overflow-hidden border-t border-line bg-ink py-20 text-white md:py-28" aria-labelledby="about-heading">
        <div aria-hidden className="grid-field-dark absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 55% 70% at 80% 18%, rgb(28 63 124 / 0.55), transparent 62%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
            <Reveal>
              <p aria-hidden className="eyebrow !text-aqua" />
              <h2 id="about-heading" className="mt-4 text-2xl font-black leading-snug md:text-4xl">
                このメディアについて
              </h2>
              <p className="mt-6 text-[15px] leading-[1.9] text-white/70">
                経理BPO・システム開発ブログは、{site.name}が運営しています。
                自社でバックオフィスの仕組み化を実践し、その過程で分かったことを書いています。
                机上の整理ではなく、実際に動かして残った手順だけを扱います。
              </p>
              <Link
                href="/company"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-aqua underline-offset-4 hover:underline"
              >
                運営者情報を見る
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </Link>
            </Reveal>

            <Reveal delay={0.1}>
              <p aria-hidden className="eyebrow !text-aqua" />
              <h2 className="mt-4 text-2xl font-black leading-snug md:text-3xl">読んで終わりにしないための3段階</h2>
              <ol className="mt-8 grid gap-4">
                {steps.map((s, i) => (
                  <li
                    key={s.title}
                    className="flex items-start gap-5 rounded-2xl border border-white/15 bg-white/[0.06] p-6"
                  >
                    <span className="num shrink-0 pt-0.5 text-sm font-bold text-aqua">0{i + 1}</span>
                    <span>
                      <span className="block text-base font-bold text-white">{s.title}</span>
                      <span className="mt-2 block text-sm leading-7 text-white/65">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              {/* 02 で使う実物。ここに置いていた診断3つは
                  Webマーケの道具で、経理の読者には関係がなかった */}
              <a
                href={sheet.href}
                download
                className="mt-6 flex items-center gap-4 rounded-2xl border border-gold-bright/40 bg-gold-bright/10 p-5 transition-colors hover:bg-gold-bright/15"
              >
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-bright text-ink">
                  <svg width="17" height="17" viewBox="0 0 16 16">
                    <path d="M8 1.5v9M4.5 7.5L8 11l3.5-3.5M2 13.5h12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-white">{sheet.name}</span>
                  <span className="num mt-1 block text-[0.7rem] text-white/55">{sheet.spec} ・ {sheet.note}</span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* すべての記事（新しい順）。一覧に出るのは新しい数本とテーマ別だけで、どのページからも一覧されない記事が 18 本あった。
          検索エンジンが「存在は知っているが読みに来ない」（検出 - インデックス未登録）記事が 27 本あり、一覧から 1 回で届くようにする（2026-11-12） */}
      <section className="border-t border-line py-16 md:py-20" aria-labelledby="all-posts-heading" data-area="すべての記事" data-area-id="all-posts">
        <div className="mx-auto max-w-7xl px-5">
          <h2 id="all-posts-heading" className="text-xl font-black md:text-2xl">すべての記事（新しい順・{posts.length}本）</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-2 md:grid-cols-2">
            {posts.map((p) => (
              <li key={p.slug} className="flex gap-3 border-b border-line py-2 text-sm leading-7">
                <span className="num shrink-0 text-xs leading-7 text-slate">{displayDate(p.date)}</span>
                <Link href={`/blog/${p.slug}`} className="min-w-0 font-medium text-ink hover:text-pulse hover:underline">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 締めのCTA */}
      <section className="py-20 md:py-28" data-cta-pos="closing">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Reveal>
            <p aria-hidden className="eyebrow" />
            <h2 className="mt-4 text-2xl font-black leading-snug md:text-4xl">
              経理を、外に出すか。社内に残すか。
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-[1.9] text-slate md:text-base">
              どこまで任せられて、どこからは残すべきか。現在の業務量と体制をうかがったうえで、
              線引きの案と現状分析レポートをお持ちします。
              <mark className="marker">棚卸しシートを書いた状態でお持ちいただくと、初回で話が具体的に進みます</mark>
              。まだ書けていなくても構いません。
            </p>
            <Link
              href="/contact"
              data-entry-s="keiri-bpo"
                  className="mt-9 inline-block rounded-full bg-pulse px-10 py-4 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              無料相談を申し込む (現状分析レポート付き)
            </Link>
            {/* システム開発の相談は、相談フォームでシステム開発を選んで開く */}
            <p className="mt-6 text-sm text-slate">
              業務システム・Webアプリの開発のご相談は
              <Link href="/contact" data-entry-s="system-development" className="tap ml-1 font-bold text-pulse underline-offset-4 hover:underline">
                システム開発の無料相談
              </Link>
              へ。
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
