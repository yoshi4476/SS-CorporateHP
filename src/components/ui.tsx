import Link from "@/components/Link";
import { Reveal, CountUp } from "@/components/motion";
import WaveText from "@/components/WaveText";
import { services } from "@/lib/services";
import type { Metric } from "@/lib/services";

/** ==text== をマーカー、**text** を太字に変換して描画する */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(==[^=]+==|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("==") && p.endsWith("==")) {
          return (
            <mark key={i} className="marker">
              {p.slice(2, -2)}
            </mark>
          );
        }
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-bold text-ink">
              {p.slice(2, -2)}
            </strong>
          );
        }
        return p;
      })}
    </>
  );
}

/**
 * Rich と同じ記法だが、**太字** の中に事業名が含まれていればその部分をリンクにする。
 * 用途ブロックは「その用途なら別の事業のほうが合う」と誘導する場所なのに、
 * これまで名前を太字で示すだけで飛べなかった。
 */
const SERVICE_HREF: [string, string][] = services
  .map((s) => [s.name, `/services/${s.slug}`] as [string, string])
  // 短い名前が長い名前の一部を食わないよう、長いものから照合する
  .sort((a, b) => b[0].length - a[0].length);

function linkifyServices(text: string, key: string) {
  const out: React.ReactNode[] = [];
  let rest = text;
  let i = 0;
  while (rest) {
    const hit = SERVICE_HREF.map(([name, href]) => ({ name, href, at: rest.indexOf(name) }))
      .filter((h) => h.at >= 0)
      .sort((a, b) => a.at - b.at)[0];
    if (!hit) {
      out.push(rest);
      break;
    }
    if (hit.at > 0) out.push(rest.slice(0, hit.at));
    out.push(
      <Link
        key={`${key}-${i++}`}
        href={hit.href}
        className="text-pulse underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold"
      >
        {hit.name}
      </Link>,
    );
    rest = rest.slice(hit.at + hit.name.length);
  }
  return out;
}

export function RichLinked({ text }: { text: string }) {
  const parts = text.split(/(==[^=]+==|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("==") && p.endsWith("==")) {
          return (
            <mark key={i} className="marker">
              {p.slice(2, -2)}
            </mark>
          );
        }
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-bold text-ink">
              {linkifyServices(p.slice(2, -2), String(i))}
            </strong>
          );
        }
        return p;
      })}
    </>
  );
}

// 見出しの上の英字（Problem・FAQ など）は 9.92px の大文字で読めず、見出しと同じことを言っていた。
// 区画の起点を示す金の罫だけを残す。
// en は受け取るが出さない。管制塔が配る部品（AioResearchData・templates/corporate_aio_data.tsx）が今も渡してくるため、
// 型から外すと次の配信でビルドが落ちる
export function SectionHead({
  title,
  lead,
  align = "left",
  id,
}: {
  en?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  /** 見出しの id。区画の aria-labelledby から指す */
  id?: string;
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <p aria-hidden className="eyebrow" />
      <h2 id={id} className="mt-3 text-3xl font-black tracking-tight md:text-5xl">{title}</h2>
      {lead && (
        <p className={`mt-5 max-w-2xl text-[15px] leading-[1.9] text-slate md:text-base ${align === "center" ? "mx-auto" : ""}`}>
          <Rich text={lead} />
        </p>
      )}
    </Reveal>
  );
}

export function StatTile({ metric, delay = 0 }: { metric: Metric; delay?: number }) {
  const numeric = Number(metric.value.replaceAll(",", ""));
  return (
    <Reveal delay={delay} className="rounded-2xl border border-line bg-white p-6 shadow-card">
      {/* 実績の数字は金で統一。紺の面の中で数字だけが浮き上がる */}
      <p className="text-3xl font-bold text-gold md:text-4xl">
        {Number.isFinite(numeric) ? (
          <CountUp value={numeric} suffix="" />
        ) : (
          <span className="num">{metric.value}</span>
        )}
        {metric.suffix && <span className="ml-1 text-lg">{metric.suffix}</span>}
      </p>
      <p className="mt-2 text-sm font-medium text-slate">{metric.label}</p>
      {metric.note && <p className="mt-1 text-sm text-slate">{metric.note}</p>}
    </Reveal>
  );
}

export function FlowSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="m-rail grid gap-4 md:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="h-full">
          <Reveal delay={i * 0.1} className="h-full">
          <div className="relative h-full rounded-2xl border border-line bg-white p-6 shadow-card">
            <span className="num text-sm font-bold text-pulse">STEP {i + 1}</span>
            <h3 className="mt-2 text-base font-bold">{s.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate">{s.body}</p>
            {i < steps.length - 1 && (
              <svg
                aria-hidden
                className="absolute -right-4 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-pulse md:block"
                viewBox="0 0 16 16"
              >
                <path d="M5 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            )}
          </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-3">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={i * 0.06}>
          <details className="group rounded-2xl border border-line bg-white px-6 py-1 shadow-card open:pb-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-bold md:text-base [&::-webkit-details-marker]:hidden">
              <span className="flex items-start gap-3">
                <span className="font-data text-pulse">Q.</span>
                {f.q}
              </span>
              <svg
                aria-hidden
                width="14"
                height="14"
                viewBox="0 0 14 14"
                className="shrink-0 text-slate transition-transform group-open:rotate-180"
              >
                <path d="M2 4.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </summary>
            <p className="flex items-start gap-3 border-t border-line pt-4 text-[15px] leading-[1.9] text-slate">
              {/* 明るい面なので、暗い面用の aqua ではなく紺を使う */}
              <span className="font-data font-bold text-pulse">A.</span>
              {f.a}
            </p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "まずは、無料相談から。",
  body = "「何から始めればいいか分からない」段階のご相談こそ歓迎です。現状を伺い、貴社に合う打ち手を持ち帰りいただけます。",
  entryS,
}: {
  title?: string;
  body?: string;
  /** 相談フォームで選んで開くご相談内容（src/lib/entry.ts の data-entry-s） */
  entryS?: string;
}) {
  return (
    <section data-cta-pos="cta-band" data-area="相談の案内" data-area-id="cta" className="relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 80% 20%, rgb(28 63 124 / 0.5), transparent 60%), radial-gradient(ellipse 40% 60% at 12% 90%, rgb(116 199 214 / 0.14), transparent 60%)",
        }}
      />
      <WaveText text="CONTACT" tone="light" className="pointer-events-none absolute -bottom-4 left-0 select-none text-[15vw] leading-none tracking-tighter" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 text-center md:py-36">
        <Reveal>
          <p aria-hidden className="eyebrow !text-aqua" />
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-6xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.9] text-white/70 md:text-base">{body}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              data-entry-s={entryS}
                  className="w-full rounded-full bg-gold-bright px-9 py-4 text-sm font-bold text-ink shadow-lift transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              無料相談を予約する
            </Link>
            <Link
              href="/company"
                  className="w-full rounded-full border border-white/30 px-9 py-4 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              会社概要を見る
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
