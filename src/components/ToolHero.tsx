import Link from "@/components/Link";

// 相談の前に使う道具のページの頭（パンくず・見出し・説明・札）。経理のセルフチェックのページと同じ見た目
export default function ToolHero({
  crumb,
  eyebrow,
  title,
  sub,
  lead,
  tags,
}: {
  crumb: string;
  eyebrow: string;
  title: string;
  sub?: string;
  lead: string;
  tags: string[];
}) {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-20">
      <div aria-hidden className="grid-field absolute inset-0" />
      <div className="relative mx-auto max-w-3xl px-5 pb-8 pt-12 md:pt-20">
        <nav aria-label="パンくずリスト" className="text-xs text-slate">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="tap hover:text-pulse">トップ</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/services/system-development" className="tap hover:text-pulse">システム開発</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{crumb}</li>
          </ol>
        </nav>
        <p className="eyebrow mt-8">{eyebrow}</p>
        <h1 className="mt-4 text-3xl font-black leading-snug md:text-5xl md:leading-tight">
          {title}
          {sub && (
            <>
              <br />
              <span className="text-2xl md:text-4xl">{sub}</span>
            </>
          )}
        </h1>
        <p className="mt-6 text-[15px] leading-[1.9] text-slate md:text-base">{lead}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="rounded-full bg-pulse/10 px-3 py-1 text-xs font-bold text-pulse">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
