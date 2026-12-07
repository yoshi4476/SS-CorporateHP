import type { Metadata } from "next";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import SiteHealth from "@/components/SiteHealth";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import { SITE_HEALTH } from "@/lib/siteHealth";

const PATH = SITE_HEALTH.href;

export const metadata: Metadata = pageMeta({
  title: "Webサイト健康診断（無料）｜11分野・67項目",
  description:
    "URLを入れるだけで、セキュリティ・表示速度・スマホ対応・AIO・SEO・メール・法令の表示まで11分野を無料で診断します。約50項目をその場で判定し、聞き取り・競合・AIの確認を足すと66項目まで判定します。全67項目の詳しい版のレポートも無料で申し込めます。登録は不要です。",
  path: PATH,
});

const FAQ = [
  { q: "料金や登録は必要ですか？", a: "どちらも不要です。詳しい版のレポートも無料です。" },
  { q: "サイトに負荷や影響はありますか？", a: "公開されているページを数回読むだけで、サーバーの中には入りません。" },
  { q: "判定が実際の設定と違うことはありますか？", a: "あります。外から見えた情報での判定のため、詳しい版で聞き取りと担当の確認を加えます。" },
  { q: "他社のサイトも調べられますか？", a: "対象は、ご自身が管理するサイトか、公開されているページに限ります。" },
];

export default function SiteHealthPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "トップ", path: "/" },
            { name: "Webサイト健康診断", path: PATH },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: SITE_HEALTH.name,
            url: `${site.url}${PATH}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: "URLを入れるだけで11分野を診断し、約50項目をその場で判定し、聞き取り・競合・AIの確認を足すと66項目まで判定します。全67項目の詳しい版のレポートも無料で申し込めます。",
            offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" },
            provider: { "@id": `${site.url}/#organization` },
          },
          faqSchema(FAQ),
        ]}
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
              <li aria-current="page" className="text-ink">
                Webサイト健康診断
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-8">無料セルフチェック</p>
          <h1 className="mt-4 text-3xl font-black leading-snug md:text-5xl md:leading-tight">
            Webサイト健康診断
            <br />
            <span className="text-2xl md:text-4xl">11分野・67項目</span>
          </h1>
          <p className="mt-6 text-[15px] leading-[1.9] text-slate md:text-base">
            <strong className="font-bold text-ink">URLを入れるだけで、セキュリティ・表示速度・スマホ対応・AIO・SEO・メール・法令の表示まで11分野を無料で診断します。</strong>
            外から確かめられる約50項目はその場で判定し、聞き取り（バックアップ・ログインの守り・決済の守りなど）・競合のURL・地域と業種を入れると66項目まで判定します。担当の確認を加えた詳しい版のレポートも無料です。
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["無料", "登録不要", "URLだけ", "詳しい版のレポートも無料"].map((t) => (
              <span key={t} className="rounded-full bg-pulse/10 px-3 py-1 text-xs font-bold text-pulse">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12 pt-4">
        <div className="mx-auto max-w-4xl px-5">
          <SiteHealth mode="tool" />
          <p className="mt-6 text-xs leading-6 text-slate">
            ※ 対象はご自身が管理するサイト、または公開されているページに限ります。サーバーの中に入ったり、サイトを止めたりすることはありません。
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-mist py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <p className="eyebrow">About</p>
          <h2 className="mt-3 text-2xl font-black md:text-3xl">この診断でわかること</h2>
          <div className="mt-6 grid gap-4 text-[15px] leading-[1.9] text-slate">
            <p>
              <strong className="font-bold text-ink">
                Webサイト健康診断は、公開されているページ・サーバーの応答・DNS・証明書の公開記録などを外から調べ、11分野・67項目を「危険・注意・良好」の3段階で判定するツールです。
              </strong>
              各分野を100点満点で採点し（危険0点・注意50点・良好100点を、項目の重要度で重み付け）、総合スコアをA〜Eの5段階で示します。
            </p>
            <p>
              その場で判定するのは、PHP・WordPressの版や配布の終わったプラグイン、証明書の期限と更新の方法、セキュリティヘッダー、SPF・DKIM・DMARC、構造化データ・見出し・サイトマップ、フォームの守り、プライバシーポリシーと外部送信の公表、「No.1」などの表示の根拠です。表示速度・文字の大きさ・ボタンの押しやすさ・コントラストは、Googleの計測（PageSpeed Insights）で続けて測ります。
            </p>
            <p>
              外から測れない項目（ログインの守り・バックアップ・保守の担当・メールの届き方・決済の設定）と、競合3社との比較・AIの答えでの紹介され方は、
              <strong className="font-bold text-ink">詳しい版（無料）</strong>
              で聞き取りと担当の確認を加えてお調べします。仕上がりの形は
              <Link href={SITE_HEALTH.sample} className="mx-1 font-bold text-pulse underline-offset-4 hover:underline">
                レポートの見本（架空の会社）
              </Link>
              でご覧いただけます。
            </p>
            <p className="text-sm">
              ※ 外から見えた情報での判定のため、実際の設定と違うことがあります（例：ロボットよけを送信の直前に読み込む作り）。法令に関わる判定は目安で、法的な判断は専門家にご確認ください。
            </p>
          </div>

          <h2 className="mt-14 text-2xl font-black md:text-3xl">よくある質問</h2>
          <dl className="mt-6 grid gap-4">
            {FAQ.map((f) => (
              <div key={f.q} className="rounded-2xl border border-line bg-raise p-5">
                <dt className="font-bold">{f.q}</dt>
                <dd className="mt-2 text-sm leading-7 text-slate">{f.a}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 text-sm leading-7 text-slate">
            直し方の相談やサイトの作り直しは、
            <Link href="/contact" className="mx-1 font-bold text-pulse underline-offset-4 hover:underline">
              無料相談
            </Link>
            からどうぞ。
          </p>
        </div>
      </section>
    </>
  );
}
