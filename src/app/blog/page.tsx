import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import BlogList, { type ListItem } from "@/components/BlogList";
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
import { posts, displayDate, thumbOf, isSysdev, type BlogPost } from "@/lib/blog";
import { themes } from "@/lib/themes";
import { keywords, facts, problems, glossary, steps, sheet } from "@/lib/bpo";
import { getService } from "@/lib/services";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { readingLinks } from "@/lib/reading";
import { site } from "@/lib/site";

// 2026-12-14 運用者「コラムのBPO記事とシステム開発記事を分けてほしい」「BPOだけの掲出ではなくシステムの掲出もすること」。
// 1つの新着一覧に混ぜると、本数の多い経理の記事にシステム開発の記事が埋もれる。節を分け、システム開発を先に置く
const sysdevPosts = posts.filter(isSysdev);
const keiriPosts = posts.filter((p) => !isSysdev(p));
const sysdevService = getService("system-development");

// キーワード帯。経理の語だけだった
const SYSDEV_KEYWORDS = ["システム開発の費用", "業務システム", "Webアプリ", "見積もりの見方", "開発会社の選び方"];
const bandKeywords = keywords.flatMap((k, i) => (SYSDEV_KEYWORDS[i] ? [SYSDEV_KEYWORDS[i], k] : [k]));

export const metadata: Metadata = pageMeta({
  title: "コラム｜システム開発と経理の外注の判断に使う実務メディア",
  description:
    "業務システム・Webアプリの開発と、記帳・請求・給与計算といった経理業務の外注を、中小企業の実務目線で解説するメディアです。システム開発の費用の目安・見積もりの見方・開発会社の選び方と、経理代行の費用相場や依頼先の選び方を載せています。",
  path: "/blog",
});

function toItem(p: BlogPost): ListItem {
  // クライアントに渡すのは表示に使う項目だけ。本文HTMLは巨大なので含めない
  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    categoryName: p.categoryName,
    date: p.date,
    dateLabel: displayDate(p.date),
    readingMinutes: p.readingMinutes,
    ...(thumbOf(p) ? { eyecatch: thumbOf(p) } : {}),
  };
}

function LeadCard({ post }: { post: BlogPost }) {
  return (
    <Reveal delay={0.1}>
      <Link
        href={`/blog/${post.slug}`}
        className="group mt-8 grid overflow-hidden rounded-3xl border border-line bg-raise shadow-card transition-colors hover:border-pulse/40 lg:grid-cols-[1.1fr_1fr]"
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-mist lg:aspect-auto lg:min-h-[320px]">
          {thumbOf(post) ? (
            <Image
              src={thumbOf(post)!}
              alt={`${post.title}のアイキャッチ画像`}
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
            <span className="rounded-full bg-pulse/10 px-3 py-1 text-xs font-bold text-pulse">{post.categoryName}</span>
            <time dateTime={post.date} className="num text-xs text-slate">
              {displayDate(post.date)}
            </time>
            <span className="num text-xs text-slate">約{post.readingMinutes}分</span>
          </span>
          <span className="mt-4 block text-xl font-black leading-relaxed group-hover:text-pulse md:text-3xl">{post.title}</span>
          <span className="mt-4 block text-[15px] leading-[1.9] text-slate">{post.description}</span>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-pulse">
            続きを読む
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform group-hover:translate-x-1">
              <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </span>
        </span>
      </Link>
    </Reveal>
  );
}

function PostIndex({ title, list }: { title: string; list: BlogPost[] }) {
  return (
    <>
      <h3 className="mt-10 text-lg font-black md:text-xl">
        {title}（{list.length}本）
      </h3>
      <ul className="mt-4 grid gap-x-8 gap-y-2 md:grid-cols-2">
        {list.map((p) => (
          <li key={p.slug} className="flex gap-3 border-b border-line py-2 text-sm leading-7">
            <span className="num shrink-0 text-xs leading-7 text-slate">{displayDate(p.date)}</span>
            <Link href={`/blog/${p.slug}`} className="min-w-0 font-medium text-ink hover:text-pulse hover:underline">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

const ENTRIES = [
  {
    href: "#system-dev",
    name: "システム開発のコラム",
    count: sysdevPosts.length,
    body: "業務システム・Webアプリを外に頼むときの費用・見積もり・開発会社の選び方",
  },
  {
    href: "#keiri-bpo",
    name: "経理BPOのコラム",
    count: keiriPosts.length,
    body: "記帳・請求・給与計算の外注と、月次決算・インボイス・電子帳簿保存法の実務",
  },
];

export default function BlogPage() {
  const [sysLead, ...sysRest] = sysdevPosts;
  const [keiriLead, ...keiriRest] = keiriPosts;
  const sysTheme = themes.find((t) => t.sysdev);
  const keiriThemes = themes.filter((t) => !t.sysdev);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "トップ", path: "/" },
            { name: "コラム", path: "/blog" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "コラム",
            description: "業務システムの開発と、経理業務の外注を、中小企業の実務目線で解説するメディア",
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
            background: "radial-gradient(ellipse 45% 55% at 85% 25%, rgb(28 63 124 / 0.07), transparent 62%)",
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
            <p className="eyebrow">コラム</p>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-[1.3] md:text-5xl">
              業務は、止められない。
              <br />
              でも、抱え込む必要はない。
            </h1>
            <p className="mt-8 max-w-2xl text-[15px] leading-[1.9] text-slate md:text-base">
              手作業を仕組みに置き換えるシステム開発と、記帳・請求・給与計算の外注。
              <mark className="marker">作る範囲・外に出す範囲と、社内に残す線引き</mark>
              を、中小企業の実務目線でまとめているメディアです。
            </p>
          </Reveal>
          {/* 入口を2つに分ける。どちらの記事を読みに来たかで、最初に行き先が決まるように */}
          <Reveal delay={0.14}>
            <nav aria-label="コラムの種類" className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
              {ENTRIES.map((e) => (
                <a
                  key={e.href}
                  href={e.href}
                  className="group flex flex-col rounded-2xl border border-line-strong bg-raise p-6 shadow-card transition-colors hover:border-pulse"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-lg font-black group-hover:text-pulse">{e.name}</span>
                    <span className="num shrink-0 text-sm font-bold text-pulse">{e.count}本</span>
                  </span>
                  <span className="mt-2 text-sm leading-7 text-slate">{e.body}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-pulse">
                    記事を見る
                    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform group-hover:translate-y-0.5">
                      <path d="M7 2v9M3.5 7.5L7 11l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </span>
                </a>
              ))}
            </nav>
          </Reveal>
        </div>

        {/* キーワード帯 */}
        <div aria-hidden className="overflow-hidden border-y border-line bg-raise/80 py-3.5">
          <div className="flex">
            <div className="animate-marquee flex shrink-0 items-center">
              {[...bandKeywords, ...bandKeywords].map((k, i) => (
                <span key={i} className="flex shrink-0 items-center whitespace-nowrap">
                  <span className="text-[0.78rem] font-bold text-ink">{k}</span>
                  <span className="mx-7 h-3 w-px bg-line-strong" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* システム開発のコラム */}
      <section id="system-dev" className="scroll-mt-24 py-20 md:py-28" aria-labelledby="sysdev-heading">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            id="sysdev-heading"
            title="システム開発のコラム"
            lead="業務システム・予約や在庫の仕組み・Webアプリを外に頼むときの費用の目安、見積もりの見方、開発会社の選び方。==市販のツールで足りるかの見極めから==、発注して動かすまでをまとめています。"
          />

          {sysdevService?.image && (
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <Reveal className="lg:sticky lg:top-28">
                <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                  <Image src={sysdevService.image.src} alt={sysdevService.image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
                </figure>
                <p className="mt-3 text-xs text-slate">※ 写真はイメージです。</p>
              </Reveal>
              <div>
                <h3 className="text-xl font-black md:text-2xl">こんな状態になっていませんか</h3>
                <div className="mt-6 grid gap-4">
                  {sysdevService.challenges.map((c, i) => (
                    <Reveal key={c} delay={(i % 2) * 0.07}>
                      <div className="flex items-start gap-4 rounded-2xl border border-line bg-raise p-6 shadow-card">
                        <span aria-hidden className="num mt-0.5 shrink-0 text-xs font-bold text-pulse">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-sm leading-7">{c}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          )}

          <h3 className="mt-16 text-xl font-black md:text-2xl">新着記事</h3>
          {sysLead ? (
            <>
              <LeadCard post={sysLead} />
              {sysRest.length > 0 && <BlogList items={sysRest.map(toItem)} showTabs={false} />}
            </>
          ) : (
            <p className="mt-8 rounded-2xl border border-line bg-raise px-6 py-12 text-center text-sm text-slate">
              記事の準備中です。まもなく公開します。
            </p>
          )}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/contact"
              data-entry-s="system-development"
              className="inline-flex items-center justify-center rounded-full bg-pulse px-9 py-4 text-center text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              システム開発の無料相談
            </Link>
            <Link
              href="/services/system-development"
              className="rounded-full border border-line-strong px-8 py-4 text-center text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
            >
              システム開発のサービスを見る
            </Link>
            <Link href="/tools/sysdev-check" className="tap px-2 py-3 text-center text-sm font-bold text-pulse underline-offset-4 hover:underline">
              作るか、市販で足りるか（5問の診断）
            </Link>
            {sysTheme && (
              <Link href={`/blog/theme/${sysTheme.slug}`} className="tap px-2 py-3 text-center text-sm font-bold text-pulse underline-offset-4 hover:underline">
                {sysTheme.name}の記事をまとめて読む
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 経理BPOのコラム */}
      <section id="keiri-bpo" className="scroll-mt-24 border-t border-line bg-mist py-20 md:py-28" aria-labelledby="keiri-heading">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            id="keiri-heading"
            title="経理BPOのコラム"
            lead="記帳・請求・給与計算の外注と、月次決算・インボイス・電子帳簿保存法への対応。経理は、動いているうちは問題として表に出ません。==止まってから気づく==のがこの領域です。"
          />

          {/* 実績タイル */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.07}>
                <div className="border-l-2 border-pulse pl-5">
                  <p className="leading-none">
                    <span className="num text-3xl font-bold text-ink md:text-4xl">
                      {/* 年（2026年基準）は数え上げると「2,026」と桁区切りで出る */}
                      {/^[\d,]+$/.test(f.value) && !f.suffix.startsWith("年") ? <CountUp value={Number(f.value.replaceAll(",", ""))} /> : f.value}
                    </span>
                    {f.suffix && <span className="ml-1 text-base font-bold text-pulse">{f.suffix}</span>}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate">{f.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 読者の状態 */}
          <div className="mt-16 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal className="lg:sticky lg:top-28">
              <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                <Image src="/images/shelf/staffing-1.webp" alt="書類に追われる経理担当者のイメージ" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
              </figure>
              <p className="mt-3 text-xs text-slate">※ 写真はイメージです。</p>
            </Reveal>
            <div>
              <h3 className="text-xl font-black md:text-2xl">こんな状態になっていませんか</h3>
              <div className="mt-6 grid gap-4">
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

          {/* 用語集 */}
          <h3 className="mt-16 text-xl font-black md:text-2xl">30秒でわかる、4つの用語</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate">経理BPOのコラムで繰り返し出てくる言葉です。ここだけ押さえれば記事が読めます。</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

          {/* 新着順だけでは、同じ困りごとの記事を続けて読めない */}
          <h3 className="mt-16 text-xl font-black md:text-2xl">テーマから探す</h3>
          <ul className="mt-6 flex flex-wrap gap-3">
            {keiriThemes.map((t) => (
              <li key={t.slug}>
                <Link href={`/blog/theme/${t.slug}`} className="tap inline-block rounded-full border border-line-strong bg-raise px-5 py-2.5 text-sm font-bold hover:border-pulse hover:text-pulse">
                  {t.name}
                  <span className="num ml-1.5 text-xs text-slate">{t.count}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-16 text-xl font-black md:text-2xl">新着記事</h3>
          {keiriLead && (
            <>
              <LeadCard post={keiriLead} />
              <BlogList items={keiriRest.map(toItem)} />
            </>
          )}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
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
              className="rounded-full border border-line-strong bg-raise px-8 py-4 text-center text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
            >
              経理BPOのサービスを見る
            </Link>
            <Link href="/contact" data-entry-s="keiri-bpo" className="tap px-2 py-3 text-center text-sm font-bold text-pulse underline-offset-4 hover:underline">
              経理BPOの無料相談
            </Link>
          </div>
        </div>
      </section>

      {/* 比較表・用語集・調査は記事から作ったまとめ。どこからもリンクが無く孤立していた */}
      <section className="border-t border-line py-10">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 px-5 text-sm">
          <span className="font-bold text-slate">ほかの探し方</span>
          {readingLinks().map((r) => (
            <Link key={r.href} href={r.href} className="tap font-bold text-pulse underline-offset-4 hover:underline">
              {r.label}
            </Link>
          ))}
        </p>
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
            background: "radial-gradient(ellipse 55% 70% at 80% 18%, rgb(28 63 124 / 0.55), transparent 62%)",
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
                コラムは、{site.name}が運営しています。
                自社でバックオフィスの仕組み化を実践し、その過程で分かったことを書いています。
                机上の整理ではなく、実際に動かして残った手順だけを扱います。
              </p>
              <Link href="/company" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-aqua underline-offset-4 hover:underline">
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
                  <li key={s.title} className="flex items-start gap-5 rounded-2xl border border-white/15 bg-white/[0.06] p-6">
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
                  <span className="num mt-1 block text-[0.7rem] text-white/55">
                    {sheet.spec} ・ {sheet.note}
                  </span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* すべての記事（新しい順）。一覧に出るのは新しい数本とテーマ別だけで、どのページからも一覧されない記事が 18 本あった。
          検索エンジンが「存在は知っているが読みに来ない」（検出 - インデックス未登録）記事が 27 本あり、一覧から 1 回で届くようにする（2026-11-12）。
          2026-12-14 からシステム開発と経理BPOに分けて並べる */}
      <section className="border-t border-line py-16 md:py-20" aria-labelledby="all-posts-heading" data-area="すべての記事" data-area-id="all-posts">
        <div className="mx-auto max-w-7xl px-5">
          <h2 id="all-posts-heading" className="text-xl font-black md:text-2xl">
            すべての記事（新しい順・{posts.length}本）
          </h2>
          {sysdevPosts.length > 0 && <PostIndex title="システム開発" list={sysdevPosts} />}
          <PostIndex title="経理BPO" list={keiriPosts} />
        </div>
      </section>

      {/* 締めのCTA。システム開発と経理BPOの相談を同じ重さで並べる */}
      <section className="py-20 md:py-28" data-cta-pos="closing">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Reveal>
            <p aria-hidden className="eyebrow" />
            <h2 className="mt-4 text-2xl font-black leading-snug md:text-4xl">仕組みにするか。外に出すか。社内に残すか。</h2>
            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-[1.9] text-slate md:text-base">
              システム開発は、開発が要るかどうか、市販のツールで足りるかの見極めからご相談いただけます。
              経理BPOは、現在の業務量と体制をうかがったうえで、線引きの案と現状分析レポートをお持ちします。
              <mark className="marker">棚卸しシートを書いた状態でお持ちいただくと、初回で話が具体的に進みます</mark>
              。まだ書けていなくても構いません。
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                data-entry-s="system-development"
                className="inline-block rounded-full bg-pulse px-10 py-4 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                システム開発の無料相談
              </Link>
              <Link
                href="/contact"
                data-entry-s="keiri-bpo"
                className="inline-block rounded-full bg-pulse px-10 py-4 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                経理BPOの無料相談 (現状分析レポート付き)
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
