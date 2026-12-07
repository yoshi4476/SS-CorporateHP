import type { Metadata } from "next";
import Image from "next/image";
import entities from "@/lib/entities.json";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
// 記事は検索から着地する。motion の Reveal は opacity:0 で始めるため、JSが動くまで
// 見出しと本文が見えず、LCP が3秒を超えていた。記事では演出なしで即描画する
function Reveal({ children, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
}
import { CtaBand } from "@/components/ui";
import { sheet } from "@/lib/bpo";
import { services } from "@/lib/services";
import { StickyCta } from "@/components/LpCta";
import InlineToolBox from "@/components/InlineToolBox";
import {
  allPosts,
  getAnyPost,
  relatedPosts,
  adjacentPosts,
  displayDate,
  withToc,
  markH2Areas,
  splitBody,
  splitAfterLead,
  splitAfterFirstSection,
  wantsKeiriCheck,
  isSysdev,
  blogNameOf,
  thumbOf,
} from "@/lib/blog";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./article.css";

type Props = { params: Promise<{ slug: string }> };

// 記事の追従サイドバーに置く自社プロダクト。記事の読者がそのまま検討に進める導線
const PRODUCT_LINKS = [
  {
    href: "/rakushift",
    kind: "SaaS紹介",
    name: "ラクシフトAI",
    body: "シフト作成をAIに任せるクラウド。月額3,380円 (税込)〜",
  },
  {
    href: "/aio-agent",
    kind: "エージェント紹介",
    name: "AIO（SEO）対策エージェント",
    body: "記事を書いて出し続けるAIエージェントを、LPごと納品",
  },
];

// 本文の途中の相談の案内。以前は「事業のご案内／事業名／短い説明」のカードで事業ページへ渡すだけで、
// 2026年10月（日本の訪問）は記事の表示458回に対し、記事から経理BPOのページへ進んだのは1回、記事から相談のページへ進んだのも1回だった。
// 本文末の相談のボタン（管制塔が入れる cta-box）は83%が本文の8割より後ろにあり、90%まで読まれたのは表示の約8.5%（39回）。
// 途中で読んでいる人の用件（外に出すか迷っている）に合わせて言い、相談へ直接つなぐ。事業ページは添える
// 数字は管制塔の data/first_party_facts.json の keiri-bpo-10（運用者の申告 2026-10-20）だけを使う
const MID_COPY: Record<string, { kicker: string; title: string; body: string; button: string }> = {
  "keiri-bpo": {
    kicker: "経理を外に出すか迷っている方へ",
    title: "どこまで外に出せるかを、現状を伺って切り分けます",
    body: "記帳・請求・支払・給与のうち、外に出せる範囲と社内に残す範囲を、無料の相談で整理します。当社は2023年4月から2026年9月までに、経理代行・記帳代行を48社で担当しました。",
    button: "経理の外注を無料で相談する",
  },
  "ai-consulting": {
    kicker: "社内の作業を減らしたい方へ",
    title: "どの作業から減らすかを、現状を伺って決めます",
    body: "いまの手順を伺い、AIや仕組みで減らせる作業と、人が判断する作業を分けるところから始めます。相談は無料です。",
    button: "無料で相談する",
  },
  // システム開発の記事（2026-12-07〜）。サービスのページの「市販のツールで足りるなら、開発は不要です」と同じ立場で言う。
  // 実績の数字は、管制塔の一次情報に登録された値が出るまで書かない
  "system-development": {
    kicker: "システムを外に頼むか迷っている方へ",
    title: "作るべきか、市販のツールで足りるかから一緒に見極めます",
    body: "いまの業務の流れと困りごとを伺い、開発が要る範囲・市販のツールで済む範囲・最初に作る範囲と費用の目安を、無料の相談で整理します。",
    button: "システム開発を無料で相談する",
  },
};

// 記事は全てビルド時に静的生成する（実行時にファイルを読まないため Workers 上でも安全）
export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getAnyPost(slug);
  if (!post) return {};
  return {
    ...(post.noindex ? { robots: { index: false, follow: true } } : {}),
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      // og:url が無かった（Ahrefs 2026-09-29: 記事ほぼ全部でOGP不完全）
      url: `${site.url}/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.dateModified,
      // 浅いマージで layout の画像が消えるため、アイキャッチが無い記事も共通画像を必ず入れる
      images: [{ url: post.eyecatch || "/ogp.png" }],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getAnyPost(slug);
  if (!post) notFound();

  const toc = withToc(post.html);
  const { headings } = toc;
  const html = markH2Areas(toc.html);
  const [bodyHead, bodyTail] = splitBody(html);
  // セルフチェックの入口は最初の節の終わりに1つだけ置く。
  // 節が1つしか無い（直後に事業の案内が来る）記事は、従来どおり1文結論の直後に置く
  const keiri = wantsKeiriCheck(post);
  const leadSplit = keiri
    ? (splitAfterFirstSection(bodyHead) ?? splitAfterLead(bodyHead))
    : null;
  // 記事のテーマに合う事業へ渡す。法対応の記事も、行き着く先は外注の判断。
  // 以前はカテゴリがバックオフィスなら全部 AIコンサルへ渡しており、「バックオフィスBPOとは」の読者まで AI の案内を見ていた
  // システム開発の記事はシステム開発の相談へ（経理のセルフチェック・棚卸しシートは出さない）
  const sysdev = isSysdev(post);
  const pick = sysdev ? "system-development" : keiri ? "keiri-bpo" : "ai-consulting";
  const svc = services.find((s) => s.slug === pick);
  const mid = MID_COPY[pick];
  const url = `${site.url}/blog/${post.slug}`;
  // 記事が扱う実体（IT導入補助金など）を公式の場所へ結ぶ。AI検索が同じ実体として束ねる。
  // 表は管制塔側の scripts/entities.py と同じ（entities.json に書き出したもの）
  const plain = post.html.replace(/<[^>]+>/g, " ");
  const hit = (alias: string, text: string) =>
    /^[A-Za-z ]+$/.test(alias) ? new RegExp(`(?<![A-Za-z])${alias}(?![A-Za-z])`, "i").test(text) : text.includes(alias);
  const found = (text: string) => entities.entities.filter((e) => e.aliases.some((a) => hit(a, text)));
  const about = found(`${post.title}`).slice(0, 3).map((e) => ({ "@type": "Thing", name: e.name, sameAs: e.sameAs }));
  const aboutNames = new Set(about.map((a) => a.name));
  const mentions = found(plain)
    .filter((e) => !aboutNames.has(e.name))
    .slice(0, 6)
    .map((e) => ({ "@type": "Thing", name: e.name, sameAs: e.sameAs }));
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    ...(about.length ? { about } : {}),
    ...(mentions.length ? { mentions } : {}),
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.dateModified,
    // 記事の著者は法人ではなく実在の個人にする。組織名だけでは
    // 検索エンジンにもAIにも「誰の経験・専門性か」が伝わらない
    author: {
      "@type": "Person",
      name: site.ceo,
      jobTitle: "セブンセンシズ株式会社 代表取締役",
      url: "https://ai.7senses.co.jp/author/haraguchi/",
      knowsAbout: entities.knowsAbout,
      worksFor: { "@id": `${site.url}/#organization` },
    },
    // @id の参照だけだと、参照を解決しない読み手には発行者が空に見える。名前とURLも書く
    publisher: { "@type": "Organization", "@id": `${site.url}/#organization`,
                 name: "セブンセンシズ株式会社", url: site.url },
    mainEntityOfPage: url,
    ...(post.eyecatch ? { image: `${site.url}${post.eyecatch}` } : {}),
  };
  // FAQはAI検索での引用を狙うため本文と完全に一致させる（エンジン側で保証している）
  const faqSchema =
    post.faq && post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const related = relatedPosts(post.slug);
  const { prev, next } = adjacentPosts(post.slug);

  return (
    <>
      <JsonLd
        data={[
          articleSchema,
          ...(faqSchema ? [faqSchema] : []),
          breadcrumbSchema([
            { name: "トップ", path: "/" },
            { name: blogNameOf(post), path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <section data-area="記事の冒頭" data-area-id="hero" className="relative overflow-hidden pt-16 md:pt-20">
        <div aria-hidden className="grid-field absolute inset-0" />
        <div className="relative mx-auto max-w-5xl px-5 pb-8 pt-10 md:pt-16">
          <Reveal>
            <nav aria-label="パンくずリスト" className="text-xs text-slate">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="tap hover:text-pulse">トップ</Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/blog" className="tap hover:text-pulse">{blogNameOf(post)}</Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-ink">{post.title}</li>
              </ol>
            </nav>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <time dateTime={post.date} className="num text-sm text-slate">
                {displayDate(post.date)}
              </time>
              <span className="rounded-full bg-pulse/10 px-3 py-0.5 text-xs font-bold text-pulse">
                {post.categoryName}
              </span>
              <span className="num text-xs text-slate">約{post.readingMinutes}分</span>
              {post.dateModified !== post.date && (
                <span className="num text-xs text-slate">
                  最終更新 {displayDate(post.dateModified)}
                </span>
              )}
            </div>
            <h1 className="mt-4 text-2xl font-black leading-normal md:text-4xl md:leading-snug">
              {post.title}
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-[1.9] text-slate md:text-base">
              {post.description}
            </p>
          </Reveal>

          {thumbOf(post) && (
            <figure className="mt-8 overflow-hidden rounded-3xl border border-line bg-mist md:mt-10">
                <Image
                  src={thumbOf(post)!}
                  alt={post.title}
                  width={1200}
                  height={630}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="h-auto w-full"
                />
              </figure>
          )}
        </div>
      </section>

      <section className="pb-16 pt-2 md:pb-20">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 lg:grid-cols-[1fr_16rem] lg:gap-12">
          <article className="min-w-0">
            {headings.length >= 3 && (
              <Reveal>
                <nav
                  aria-label="目次"
                  className="rounded-3xl border border-line bg-raise p-6 lg:hidden"
                >
                  <p className="text-xs font-bold tracking-widest text-faint">目次</p>
                  <ol className="mt-4 space-y-2.5">
                    {headings.map((h) => (
                      <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
                        <a
                          href={`#${h.id}`}
                          className="tap text-sm leading-relaxed text-ink-soft hover:text-pulse"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </Reveal>
            )}

            {/* 本文はスクロール連動アニメで包まない。
                目次アンカーで途中に着地したときに本文が消えるのを避けるため */}
            {/* 記事は長い。読み終える前に離脱する人のために、
                スマホだけ追従バーを出す (末尾のオファーが見えたら引っ込む) */}
            {/* 経理の記事では、追従バーを PDF からセルフチェックに替える。2026年10月（日本）、記事の PDF の保存は1回だけで
                （file_download は自前と GA4 の自動計測で1回に2件ずつ記録される）、記事の中で最も押されていたのはセルフチェック
                （表示297回・押下6回）だった。スマホで4ページの PDF を開くより、その場で答えるほうが進みやすい */}
            {sysdev ? (
              <StickyCta
                label="無料で相談する"
                note="作るか・市販で足りるかの見極めから"
                entryS="system-development"
                endId="article-end-cta"
              />
            ) : keiri ? (
              <StickyCta
                label="5問で確かめる"
                note="外に出せる範囲の目安・無料"
                href="/tools/keiri-check"
                entryFrom={`/blog/${post.slug}`}
                endId="article-end-cta"
              />
            ) : (
              <StickyCta
                label="資料を受け取る"
                note="経理業務の棚卸しシート・登録不要"
                href={sheet.href}
                download
                endId="article-end-cta"
              />
            )}
            <div
              className="article-body article-body-lead mt-10 border-t border-line pt-10 lg:mt-0"
              dangerouslySetInnerHTML={{ __html: leadSplit ? leadSplit[0] : bodyHead }}
            />
            {leadSplit && (
              <>
                <InlineToolBox from={`/blog/${post.slug}`} place="article" />
                <div className="article-body" dangerouslySetInnerHTML={{ __html: leadSplit[1] }} />
              </>
            )}

            {/* 読み進めている途中で、記事のテーマに合う事業へ渡す。
                末尾のオファーだけでは読み切った人にしか届かない */}
            {svc && mid && bodyTail && (
              <div
                data-area="相談の案内（本文の途中）"
                data-area-id="mid_cta"
                className="my-10 rounded-3xl border border-gold/30 bg-gold-tint p-7"
              >
                <p className="text-[13px] font-bold text-gold-deep">{mid.kicker}</p>
                <p className="mt-2 text-base font-bold leading-relaxed text-ink md:text-lg">{mid.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate">{mid.body}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href="/contact"
                    data-entry-s={svc.slug}
                    data-cta="article_mid_contact"
                    className="tap inline-flex items-center justify-center rounded-full bg-pulse px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
                  >
                    {mid.button}
                  </Link>
                  <Link
                    href={`/services/${svc.slug}`}
                    data-cta="article_mid_service"
                    className="tap inline-flex items-center gap-1.5 text-sm font-bold text-pulse underline-offset-4 hover:underline"
                  >
                    {svc.name}の内容を見る
                    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                      <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </Link>
                </div>
              </div>
            )}

            {bodyTail && (
              <div className="article-body" dangerouslySetInnerHTML={{ __html: bodyTail }} />
            )}

            <Reveal>
              {sysdev ? (
              <aside id="article-end-cta" data-area="読み終えた方へ" data-area-id="article-end-cta" className="mt-14 overflow-hidden rounded-3xl bg-ink px-7 py-8 text-paper md:px-10">
                {/* システム開発の記事は経理の棚卸しシートではなく、システム開発の相談とサービスの内容へ渡す */}
                <p className="text-xs font-bold tracking-widest text-gold-bright">読み終えた方へ</p>
                <h2 className="mt-3 text-lg font-black leading-snug md:text-xl">
                  開発が要るか、市販のツールで足りるか
                </h2>
                <p className="mt-3 text-[15px] leading-[1.9] text-paper/70">
                  業務の流れと困りごとを伺い、作る範囲・既存のツールで済む範囲・最初に作る範囲と費用の目安を整理します。要件が固まっていない段階でも構いません。
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    data-entry-s="system-development"
                    data-cta="article_end_contact"
                    className="tap inline-flex items-center gap-2 rounded-full bg-gold-bright px-6 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    システム開発を無料で相談する
                  </Link>
                  <Link
                    href="/services/system-development"
                    data-cta="article_end_service"
                    className="tap inline-flex items-center rounded-full border border-paper/30 px-6 py-3 text-sm font-bold text-paper transition-colors hover:border-paper"
                  >
                    システム開発の内容を見る
                  </Link>
                </div>
                <p className="mt-4 text-sm text-paper/60">相談は無料です。費用は要件を伺ってから概算をご提示します。</p>
              </aside>
              ) : (
              <aside id="article-end-cta" data-area="読み終えた方へ" data-area-id="article-end-cta" className="mt-14 overflow-hidden rounded-3xl bg-ink px-7 py-8 text-paper md:px-10">
                <p className="text-xs font-bold tracking-widest text-gold-bright">読み終えた方へ</p>
                <h2 className="mt-3 text-lg font-black leading-snug md:text-xl">
                  {sheet.name}
                  <span className="num ml-3 align-middle text-xs font-bold text-paper/50">{sheet.spec}</span>
                </h2>
                <p className="mt-3 text-[15px] leading-[1.9] text-paper/70">{sheet.body}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={sheet.href}
                    download
                    className="tap inline-flex items-center gap-2 rounded-full bg-gold-bright px-6 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden>
                      <path d="M8 1.5v9M4.5 7.5L8 11l3.5-3.5M2 13.5h12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    無料でダウンロードする
                  </a>
                  <Link
                    href="/contact"
                    data-entry-s="keiri-bpo"
                    className="tap inline-flex items-center rounded-full border border-paper/30 px-6 py-3 text-sm font-bold text-paper transition-colors hover:border-paper"
                  >
                    先に相談する
                  </Link>
                </div>
                <p className="mt-4 text-sm text-paper/60">{sheet.note}</p>
              </aside>
              )}
            </Reveal>

            {(prev || next) && (
              <nav
                aria-label="前後の記事"
                className="mt-10 grid gap-3 border-t border-line pt-8 sm:grid-cols-2"
              >
                {prev ? (
                  <Link
                    href={`/blog/${prev.slug}`}
                    className="group rounded-2xl border border-line bg-raise px-6 py-4 transition-colors hover:border-pulse/40"
                  >
                    <span className="text-xs text-faint">← 前の記事</span>
                    <span className="mt-1.5 block text-sm font-bold leading-relaxed group-hover:text-pulse">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link
                    href={`/blog/${next.slug}`}
                    className="group rounded-2xl border border-line bg-raise px-6 py-4 text-right transition-colors hover:border-pulse/40"
                  >
                    <span className="text-xs text-faint">次の記事 →</span>
                    <span className="mt-1.5 block text-sm font-bold leading-relaxed group-hover:text-pulse">
                      {next.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </article>

          {/* 慣性スクロール (#smooth-content が position:fixed) の下では position:sticky が
              効かないため、追従はさせずに本文の横へ素直に並べる */}
          <aside className="hidden lg:block" data-cta-pos="sidebar">
            <div className="space-y-6">
              {headings.length >= 3 && (
                <nav aria-label="目次" className="rounded-3xl border border-line bg-raise p-6">
                  <p className="text-xs font-bold tracking-widest text-faint">目次</p>
                  <ol className="mt-4 space-y-2.5">
                    {headings.map((h) => (
                      <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
                        <a
                          href={`#${h.id}`}
                          className="block text-[0.8rem] leading-relaxed text-ink-soft hover:text-pulse"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <div className="rounded-3xl border border-line bg-mist p-6">
                <p className="text-xs font-bold tracking-widest text-faint">監修</p>
                {/* 法人名だけでは「誰の経験か」が読者にもAIにも伝わらない。
                    実在の個人と、経歴の実体があるページへ結び付ける */}
                <p className="mt-3 text-sm font-bold leading-relaxed">
                  {site.ceo}
                  <span className="ml-2 text-xs font-medium text-slate">
                    セブンセンシズ株式会社 代表取締役
                  </span>
                </p>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-slate">
                  {sysdev ? "システム開発・経理BPO・AI導入支援・Web集客" : "経理BPO・AI導入支援・Web集客"}を手がけています。記事の内容について詳しく知りたい方はご相談ください。
                </p>
                <a
                  href="https://ai.7senses.co.jp/author/haraguchi/"
                  target="_blank"
                  rel="noopener"
                  className="mt-3 inline-block text-[0.8rem] text-pulse underline-offset-4 hover:underline"
                >
                  経歴・執筆記事を見る
                </a>
                <Link
                  href="/contact"
                  data-entry-s={sysdev ? "system-development" : undefined}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-pulse underline-offset-4 hover:underline"
                >
                  無料相談を申し込む
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path
                      d="M2 7h9M8 3.5L11.5 7 8 10.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </Link>
              </div>

              {/* 自社プロダクト。記事の読者がそのまま検討に進めるようにする */}
              <div className="rounded-3xl border border-line bg-raise p-6">
                <p className="text-xs font-bold tracking-widest text-faint">自社プロダクト</p>
                <ul className="mt-4 grid gap-4">
                  {PRODUCT_LINKS.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="group block">
                        <span className="text-xs font-bold text-pulse">
                          {p.kind}
                        </span>
                        <span className="mt-1 block text-sm font-bold leading-snug group-hover:text-pulse">
                          {p.name}
                        </span>
                        <span className="mt-1.5 block text-[0.75rem] leading-relaxed text-slate">
                          {p.body}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section data-area="あわせて読みたい" data-area-id="related" className="border-t border-line bg-mist py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-5">
            <h2 className="text-lg font-black md:text-xl">あわせて読みたい</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group overflow-hidden rounded-3xl border border-line bg-raise transition-colors hover:border-pulse/40"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-mist">
                    {thumbOf(r) ? (
                      <Image
                        src={thumbOf(r)!}
                        alt={`${r.title}のアイキャッチ画像`}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center text-xs font-bold tracking-widest text-faint">
                        SEVEN SENSES
                      </span>
                    )}
                  </div>
                  <div className="px-6 py-5">
                    <span className="rounded-full bg-pulse/10 px-3 py-0.5 text-xs font-bold text-pulse">
                      {r.categoryName}
                    </span>
                    <span className="mt-2.5 block text-sm font-bold leading-relaxed group-hover:text-pulse">
                      {r.title}
                    </span>
                    <time dateTime={r.date} className="num mt-3 block text-xs text-faint">
                      {displayDate(r.date)}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
            <Link
              href="/blog"
              className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-pulse underline-offset-4 hover:underline"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="rotate-180">
                <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              コラム一覧に戻る
            </Link>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
