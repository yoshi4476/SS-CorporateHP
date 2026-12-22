import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import ToolHero from "@/components/ToolHero";
import { SysdevTools } from "@/components/SysdevHub";
import { SHEET_ITEMS, SHEET_PDF } from "@/lib/sysdevDocs";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

const PATH = "/tools/sysdev-sheet";

export const metadata: Metadata = pageMeta({
  title: "システム開発の要件の整理シート（PDF・無料）",
  description:
    "システム開発を相談する前・見積もりを取る前に、対象の業務・今のやり方・困っていること・関わる人・扱うデータ・つなぎたい先を1枚に書き出す整理シートです。PDFで印刷して使えます。書いたシートを見積もりの依頼に添えると、会社ごとの答えを同じ前提で比べられます。無料・登録不要です。",
  path: PATH,
});

export default function SysdevSheetPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "トップ", path: "/" },
          { name: "システム開発", path: "/services/system-development" },
          { name: "要件の整理シート", path: PATH },
        ])}
      />
      <ToolHero
        crumb="要件の整理シート"
        eyebrow="無料の書式"
        title="要件の整理シート"
        sub="相談・見積もりの前に1枚で"
        lead="システムにしたい業務と、今のやり方・困りごとを9つの欄に書き出すシートです。書いてから相談や見積もりに臨むと、話が早く、見積もりの前提もそろいます。"
        tags={["無料", "登録不要", "PDFで印刷できます"]}
      />

      <section className="pb-16 pt-4 md:pb-24">
        <div className="mx-auto max-w-3xl px-5">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SHEET_PDF}
              download
              data-cta="sysdev_sheet_pdf"
              className="inline-flex items-center gap-2 rounded-full bg-pulse px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden>
                <path d="M8 1.5v9M4.5 7.5L8 11l3.5-3.5M2 13.5h12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              PDFを受け取る（登録不要）
            </a>
            <span className="text-sm text-slate">下は同じ中身です。画面で見ながら書き出すこともできます。</span>
          </div>

          <div data-print-area className="mt-10 rounded-3xl border border-line bg-white p-6 shadow-card md:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-ink pb-4">
              <h2 className="text-2xl font-black">要件の整理シート</h2>
              <p className="text-xs text-slate">システム開発の相談・見積もりの前に</p>
            </div>
            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              {["会社名", "記入日", "記入した人"].map((l) => (
                <p key={l} className="border-b border-line pb-2 text-slate">{l}：</p>
              ))}
            </div>
            <ol className="mt-6 grid gap-6">
              {SHEET_ITEMS.map((it, i) => (
                <li key={it.title} className="break-inside-avoid">
                  <p className="flex gap-3 font-bold">
                    <span className="num text-pulse">{String(i + 1).padStart(2, "0")}</span>
                    {it.title}
                  </p>
                  <p className="mt-1 pl-8 text-xs leading-6 text-faint">{it.hint}</p>
                  <div aria-hidden className="mt-1 pl-8">
                    {Array.from({ length: it.lines }, (_, k) => (
                      <div key={k} className="h-8 border-b border-dashed border-line-strong" />
                    ))}
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-line pt-4 text-xs leading-6 text-faint">
              {site.name}　システム開発　{site.url.replace(/^https?:\/\//, "")}/services/system-development
            </p>
          </div>

          <div className="mt-10 rounded-3xl bg-ink px-7 py-8 text-paper md:px-10">
            <p className="text-lg font-black">書き出したら、そのまま相談に使えます</p>
            <p className="mt-3 text-[15px] leading-[1.9] text-paper/75">
              全部の欄が埋まっていなくても構いません。分からない欄は、相談の中で一緒に埋めます。作らずに市販のツールで足りる場合は、そうお伝えします。
            </p>
            <Link
              href="/contact"
              data-entry-s="system-development"
              data-cta="sysdev_sheet_contact"
              className="mt-6 inline-flex rounded-full bg-gold-bright px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              このシートを元に無料で相談する
            </Link>
          </div>
        </div>
      </section>
      <SysdevTools from={PATH} />
    </>
  );
}
