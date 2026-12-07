import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import ToolHero from "@/components/ToolHero";
import { SysdevTools } from "@/components/SysdevHub";
import { ESTIMATE_ITEMS, ESTIMATE_PDF } from "@/lib/sysdevDocs";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

const PATH = "/tools/sysdev-estimate";

export const metadata: Metadata = pageMeta({
  title: "システム開発の見積もりを比べる確認表（12項目）",
  description:
    "システム開発の見積もりを複数の会社から取ったときに、金額だけでなく、範囲・機能の一覧・保守・追加の費用が出る条件・作ったものの権利・毎月かかる費用など12の項目が書いてあるかを、会社ごとに確かめる表です。印刷して使えます。無料・登録不要です。",
  path: PATH,
});

const COLS = ["A社", "B社", "C社"];

export default function SysdevEstimatePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "トップ", path: "/" },
          { name: "システム開発", path: "/services/system-development" },
          { name: "見積もりの確認表", path: PATH },
        ])}
      />
      <ToolHero
        crumb="見積もりの確認表"
        eyebrow="無料の確認表"
        title="見積もりを比べるときの確認表"
        sub={`${ESTIMATE_ITEMS.length}の項目`}
        lead="金額だけで比べると、範囲や保守が抜けた見積もりが安く見えます。見積書に次の項目が書いてあるかを、会社ごとに確かめてから比べてください。"
        tags={["無料", "登録不要", "PDFで印刷できます"]}
      />

      <section className="pb-16 pt-4 md:pb-24">
        <div className="mx-auto max-w-4xl px-5">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={ESTIMATE_PDF}
              download
              data-cta="sysdev_estimate_pdf"
              className="inline-flex items-center gap-2 rounded-full bg-pulse px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden>
                <path d="M8 1.5v9M4.5 7.5L8 11l3.5-3.5M2 13.5h12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              PDFを受け取る（登録不要）
            </a>
            <span className="text-sm text-slate">印刷すると、会社ごとに印を付ける欄が付きます。</span>
          </div>

          <div data-print-area className="mt-10 rounded-3xl border border-line bg-white p-5 shadow-card md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-ink pb-4">
              <h2 className="text-2xl font-black">見積もりを比べるときの確認表</h2>
              <p className="text-xs text-slate">書いてあれば ○、無ければ聞いて書き足す</p>
            </div>
            <table className="mt-4 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs text-faint">
                  <th scope="col" className="py-2 pr-2 font-bold">項目</th>
                  <th scope="col" className="py-2 pr-2 font-bold">確かめること</th>
                  {COLS.map((c) => (
                    <th key={c} scope="col" className="hidden w-14 py-2 text-center font-bold md:table-cell print:table-cell">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ESTIMATE_ITEMS.map((it, i) => (
                  <tr key={it.title} className="break-inside-avoid border-b border-line align-top">
                    <th scope="row" className="w-32 py-3 pr-3 text-left font-bold leading-6 md:w-56 print:w-48">
                      <span className="num mr-2 text-pulse">{String(i + 1).padStart(2, "0")}</span>
                      {it.title}
                    </th>
                    <td className="py-3 pr-2 leading-6 text-slate">{it.check}</td>
                    {COLS.map((c) => (
                      <td key={c} className="hidden py-3 text-center md:table-cell print:table-cell">
                        <span aria-hidden className="inline-block h-5 w-5 rounded border border-line-strong" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 text-xs leading-6 text-faint">
              {site.name}　システム開発　{site.url.replace(/^https?:\/\//, "")}/services/system-development
            </p>
          </div>

          <div className="mt-10 rounded-3xl bg-ink px-7 py-8 text-paper md:px-10">
            <p className="text-lg font-black">当社の見積もりも、この表で比べてください</p>
            <p className="mt-3 text-[15px] leading-[1.9] text-paper/75">
              費用は要件を伺ってから概算と期間をお出しします。どこまでが保守の範囲かは、契約の前にお示しします。
            </p>
            <Link
              href="/contact"
              data-entry-s="system-development"
              data-cta="sysdev_estimate_contact"
              className="mt-6 inline-flex rounded-full bg-gold-bright px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              概算を無料で相談する
            </Link>
          </div>
        </div>
      </section>
      <SysdevTools from={PATH} />
    </>
  );
}
