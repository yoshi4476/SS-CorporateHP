import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "@/components/Link";
import DevRecord from "@/components/DevRecord";
import JsonLd from "@/components/JsonLd";
import Photo from "@/components/Photo";
import { SysdevTools } from "@/components/SysdevHub";
import { StageDiagram } from "@/components/ServiceFigures";
import { Reveal } from "@/components/motion";
import { CtaBand, FaqList, Rich, SectionHead } from "@/components/ui";
import { getService } from "@/lib/services";
import { children, getChild, HUB } from "@/lib/sysdevChildren";
import { breadcrumbSchema, faqSchema, reviewedOn } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

// 子のページを持つのはシステム開発だけ（構成の見直し案 3段目）。ほかの事業の /services/<slug>/<何か> は作らない
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string; child: string }> };

export function generateStaticParams() {
  return children.map((c) => ({ slug: "system-development", child: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { child } = await params;
  const c = getChild(child);
  if (!c) return {};
  return pageMeta({ title: c.seoTitle, description: c.metaDescription, path: `${HUB}/${c.slug}`, image: c.photo.src });
}

const arrow = (
  <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
    <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export default async function SysdevChildPage({ params }: Props) {
  const { slug, child } = await params;
  const c = getChild(child);
  const hub = getService(slug);
  if (!c || !hub || slug !== "system-development") notFound();

  const path = `${HUB}/${c.slug}`;
  const examples = c.examples.map((i) => hub.examples![i]).filter(Boolean);
  const others = children.filter((x) => x.slug !== c.slug);
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.h1,
      serviceType: "System Development",
      description: c.metaDescription,
      provider: { "@id": `${site.url}/#organization` },
      areaServed: "JP",
      url: `${site.url}${path}`,
      isPartOf: { "@type": "WebPage", "@id": `${site.url}${path}`, dateModified: reviewedOn() },
    },
    faqSchema(c.faq),
    breadcrumbSchema([
      { name: "トップ", path: "/" },
      { name: "事業内容", path: "/services" },
      { name: hub.name, path: HUB },
      { name: c.name, path },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section data-area="メインビジュアル" data-area-id="hero" className="relative overflow-hidden bg-ink text-white">
        {c.photo.variants ? (
          <Photo src={c.photo.src} alt={c.photo.alt} priority sizes="100vw" className="object-cover object-[65%_center]" />
        ) : (
          <Image src={c.photo.src} alt={c.photo.alt} fill priority sizes="100vw" className="object-cover object-[65%_center]" />
        )}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgb(8 14 26 / 0.9) 0%, rgb(8 14 26 / 0.74) 50%, rgb(8 14 26 / 0.25) 100%), linear-gradient(180deg, rgb(8 14 26 / 0.55) 0%, transparent 30%)" }}
        />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-28 md:pb-20 md:pt-36">
          <Reveal>
            <nav aria-label="パンくずリスト" className="text-xs text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="tap hover:text-aqua">トップ</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/services" className="tap hover:text-aqua">事業内容</Link></li>
                <li aria-hidden>/</li>
                <li><Link href={HUB} className="tap hover:text-aqua">{hub.name}</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-white">{c.name}</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-10 max-w-4xl text-3xl font-black leading-normal md:text-6xl md:leading-snug">{c.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg font-bold leading-9 md:text-2xl md:leading-[1.8]">{c.lead}</p>
            <p className="hero-rich mt-5 max-w-2xl text-[15px] leading-[1.9] text-white/75 md:text-base">
              <Rich text={c.body} />
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                data-entry-s="system-development"
                data-cta={`sysdev_${c.slug}_hero`}
                className="rounded-full bg-pulse px-8 py-4 text-center text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                無料で相談する（オンライン）
              </Link>
              <Link
                href="/tools/sysdev-check"
                data-entry-from={path}
                className="rounded-full border border-white/35 px-8 py-4 text-center text-sm font-bold text-white transition-colors hover:border-aqua hover:text-aqua"
              >
                作るか市販で足りるかを5問で確かめる
              </Link>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold backdrop-blur-sm">
              <span className="text-white/60">費用</span>
              <span className="text-aqua">要件を伺ってから概算と期間をご提示</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 作れるもの */}
      <section id="builds" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="builds-heading" data-area="作れるもの" data-area-id="builds">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            id="builds-heading"
            title="作れるもの"
            lead="==市販のツールで足りる部分は作らず==、合わないところだけを開発します。"
          />
          <ul className={`m-rail mt-10 grid gap-5 md:mt-12 md:grid-cols-2 ${c.builds.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
            {c.builds.map((b, i) => (
              <li key={b.name}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-card md:p-7">
                    <span className="num text-xs font-bold text-pulse">0{i + 1}</span>
                    <h3 className="mt-2 text-lg font-black leading-snug">{b.name}</h3>
                    <p className="mt-3 text-[15px] leading-[1.9] text-slate">{b.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* お悩み */}
      <section className="bg-mist py-16 md:py-24" aria-labelledby="challenges-heading" data-area="お悩み" data-area-id="challenges">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead id="challenges-heading" title="こんなお悩みはありませんか?" />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {c.challenges.map((t, i) => (
              <li key={t}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-card md:p-6">
                    <span aria-hidden className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pulse/10">
                      <svg width="14" height="14" viewBox="0 0 14 14" className="text-pulse">
                        <path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <p className="text-sm font-medium leading-7 md:text-base">「{t}」</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 進め方の要点 */}
      <section className="py-16 md:py-24" aria-labelledby="points-heading" data-area="作り方の要点" data-area-id="points">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead id="points-heading" title="作り方で気をつけること" />
          <ol className="m-rail mt-10 grid gap-5 md:mt-12 lg:grid-cols-3">
            {c.points.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-card md:p-7">
                    <span className="num text-2xl font-bold text-gold">0{i + 1}</span>
                    <h3 className="mt-2 text-lg font-bold leading-relaxed">{p.title}</h3>
                    <p className="mt-3 text-[15px] leading-[1.9] text-slate">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 証拠: AIは自社製品、業務システム・製造業は取り組み例 */}
      {c.products && <DevRecord examples={false} />}
      {examples.length > 0 && (
        <section id="examples" className="scroll-mt-24 border-t border-line py-16 md:py-24" aria-labelledby="examples-heading" data-area="取り組み例" data-area-id="examples">
          <div className="mx-auto max-w-7xl px-5">
            <SectionHead id="examples-heading" title="取り組み例" lead="どんな状況で、何を作り、どう変わったか。" />
            <div className={`m-rail mt-10 grid gap-5 md:mt-12 ${examples.length > 1 ? "lg:grid-cols-3" : "lg:max-w-3xl"}`}>
              {examples.map((ex, i) => (
                <Reveal key={ex.situation} delay={i * 0.08}>
                  <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card md:p-8">
                    <span className="num text-xs font-bold text-pulse">CASE 0{i + 1}</span>
                    <p className="mt-4 text-[13px] font-bold text-faint">以前の状況</p>
                    <p className="mt-1 text-sm font-bold leading-7">{ex.situation}</p>
                    <p className="mt-4 border-t border-line pt-4 text-[13px] font-bold text-pulse">作ったもの</p>
                    <p className="mt-1 text-sm leading-7 text-slate">{ex.action}</p>
                    <div className="mt-4 rounded-2xl bg-pulse/5 p-4">
                      <p className="text-[13px] font-bold text-pulse">変わったこと</p>
                      <p className="mt-1 text-sm font-medium leading-7 text-ink">{ex.result}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-slate">
              ※ 守秘義務のため、お客様が特定される情報は伏せています。近い業種の事例は、無料相談でご案内します。
            </p>
          </div>
        </section>
      )}

      {/* 費用 */}
      <section id="cost" className="scroll-mt-24 bg-gold-tint py-16 md:py-24" aria-labelledby="cost-heading" data-area="費用" data-area-id="cost">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            id="cost-heading"
            title="費用が決まるもの"
            lead="費用は、要件を伺ってから概算と期間をお出しします。==何で決まるか==を先にお伝えします。"
          />
          <ul className="m-rail mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
            {c.costDrivers.map((d, i) => (
              <li key={d.t}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-card md:p-7">
                    <h3 className="text-lg font-black">{d.t}</h3>
                    <p className="mt-3 text-[15px] leading-[1.9] text-slate">{d.b}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/contact"
              data-entry-s="system-development"
              data-cta={`sysdev_${c.slug}_cost`}
              className="inline-flex rounded-full bg-pulse px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              概算を無料で相談する
            </Link>
            <Link href={`${HUB}#cost`} className="inline-flex items-center gap-1.5 text-sm font-bold text-pulse underline-offset-4 hover:underline">
              費用を抑える3つの手を見る
              {arrow}
            </Link>
          </div>
        </div>
      </section>

      <SysdevTools from={path} tone="white" />

      {/* 進め方 */}
      <section id="flow" className="scroll-mt-24 border-t border-line py-16 md:py-24" aria-labelledby="flow-heading" data-area="進め方" data-area-id="flow">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead id="flow-heading" title="ご相談からの流れ" />
          <div className="mt-10 md:mt-12">
            <StageDiagram
              steps={hub.flow}
              caption={`${c.h1}の進め方。${hub.flow.map((s) => s.title).join("→")}の${hub.flow.length}段階で進めます。`}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-16 md:py-24" aria-labelledby="faq-heading" data-area="よくある質問" data-area-id="faq">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead id="faq-heading" title="よくあるご質問" />
          </div>
          <div>
            <FaqList items={c.faq} />
          </div>
        </div>
      </section>

      {/* ほかの分野 */}
      <section className="py-16 md:py-20" aria-labelledby="others-heading" data-area="ほかの分野" data-area-id="others">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead id="others-heading" title="ほかの分野を見る" />
          <div className="mt-8 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`${HUB}/${o.slug}`}
                className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-card transition-colors hover:border-pulse hover:text-pulse"
              >
                {o.h1}
              </Link>
            ))}
            <Link
              href={HUB}
              className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-card transition-colors hover:border-pulse hover:text-pulse"
            >
              システム開発のトップへ
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={`${c.h1}、まずは無料相談から。`}
        body="業務の困りごとをオンラインで伺い、そもそも作る必要があるかから一緒に考えます。"
        entryS="system-development"
      />
    </>
  );
}
