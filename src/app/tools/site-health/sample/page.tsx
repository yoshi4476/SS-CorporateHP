import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import SiteHealth from "@/components/SiteHealth";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { SITE_HEALTH } from "@/lib/siteHealth";

const PATH = SITE_HEALTH.sample;

export const metadata: Metadata = pageMeta({
  title: "Webサイト健康診断レポートの見本",
  description:
    "架空の会社のサイトを診断したWebサイト総合健康診断レポートの見本です。11分野・67項目の判定、リスク評価、改善プラン、ロードマップまで。PDFもダウンロードできます。無料で申し込める詳しい版のレポートが、どんな形で届くかを先に確かめられます。",
  path: PATH,
});

export default function SiteHealthSamplePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "トップ", path: "/" },
          { name: "Webサイト健康診断", path: SITE_HEALTH.href },
          { name: "レポートの見本", path: PATH },
        ])}
      />

      <section className="relative overflow-hidden pt-16 md:pt-20">
        <div aria-hidden className="grid-field absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-5 pb-8 pt-12 md:pt-20">
          <nav aria-label="パンくずリスト" className="text-xs text-slate">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="tap hover:text-pulse">
                  トップ
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={SITE_HEALTH.href} className="tap hover:text-pulse">
                  Webサイト健康診断
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                レポートの見本
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-8">SAMPLE REPORT</p>
          <h1 className="mt-4 text-3xl font-black leading-snug md:text-5xl md:leading-tight">
            Webサイト総合健康診断
            <br />
            <span className="text-2xl md:text-4xl">レポートの見本</span>
          </h1>
          <p className="mt-6 text-[15px] leading-[1.9] text-slate md:text-base">
            架空の会社（株式会社サンプル商事）のサイトを診断した見本です。
            <strong className="font-bold text-ink">
              セキュリティ・表示速度・スマホ対応・AIO・SEO・運用・メール・EC決済・アクセシビリティ・問い合わせ導線・競合比較・広告の表示の11分野・67項目
            </strong>
            に、リスク評価・改善プラン・ロードマップまでを1つにまとめています。会社名・URL・数値はすべて架空です。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={SITE_HEALTH.href}
              data-cta="sitehealth_sample_top"
              className="inline-flex items-center justify-center rounded-full bg-pulse px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              自社のサイトを無料で診断する
            </Link>
            <a
              href={SITE_HEALTH.pdf}
              download
              className="inline-flex items-center justify-center rounded-full border border-line-strong px-7 py-3.5 text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
            >
              見本のPDFをダウンロード
            </a>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-4 md:pb-28">
        <div className="mx-auto max-w-5xl px-5">
          <SiteHealth mode="sample" />
        </div>
      </section>
    </>
  );
}
