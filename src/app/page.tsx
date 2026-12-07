import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import SplitText from "@/components/SplitText";
import HeroVideo from "@/components/HeroVideo";

// 導入事例の写真（業種の場面のイメージ）
const CASE_PHOTO: Record<string, string> = {
  士業事務所: "/images/case-shigyou.webp",
  リフォーム業: "/images/case-reform.webp",
  製造業: "/images/case-seizou.webp",
};
import BusinessMap from "@/components/BusinessMap";
import NumberWall from "@/components/NumberWall";
import GrowthChart from "@/components/GrowthChart";
import BusinessShowcase from "@/components/BusinessShowcase";
import Photo from "@/components/Photo";
import SelfCheckBand from "@/components/SelfCheckBand";
import DevPartnerBand from "@/components/DevPartnerBand";
import DevRecord from "@/components/DevRecord";
import JsonLd from "@/components/JsonLd";
import { IndustryBars, GaugeDonut, RankTable } from "@/components/charts";
import { Reveal, CountUp } from "@/components/motion";
import { SectionHead, FlowSteps, FaqList, CtaBand } from "@/components/ui";
import { services } from "@/lib/services";
import { news } from "@/lib/news";
import { cases } from "@/lib/cases";
import { faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";

// トップはシステム開発を主役にする（運用者の決定 2026-12-07）。社名の検索で来る人が大半なので、社名は先頭のまま。
// og・twitter の題と説明は、この title・description から作られる
export const metadata: Metadata = {
  title: { absolute: "セブンセンシズ株式会社｜大阪のシステム開発・業務システム" },
  description:
    "大阪のシステム開発の会社です。受発注・顧客管理・在庫などの業務システムから、AIを組み込んだWebアプリまで、要件定義から稼働後の改修まで同じチームが担当します。経理BPO・記帳代行、AI検索（AIO）・MEOの集客、補助金の活用、HP/LP制作もご相談いただけます。",
  alternates: { canonical: "/" },
  // og:url が無く、共有・監査でトップのURLが分からなかった（Ahrefs 2026-09-29: OGP不完全）。
  // openGraph は浅くマージされるので、layout.tsx の値を持ち越したうえで url だけ足す
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    url: site.url,
    images: [{ url: "/ogp.png", width: 1200, height: 630 }],
  },
};

// 画面の質問と FAQPage は、この配列から1対1で作る。
// システム開発の詳しい質問（改修・市販ツール・補助金・費用と期間など）は事業ページに置き、ここでは入口の2問だけを短く答える
const TOP_FAQ = [
  {
    q: "システム開発は、どのくらいの規模から頼めますか?",
    a: "集計の手作業を自動にする程度の小さな開発から、受発注・顧客管理・在庫などの業務システムまで承ります。1つの業務だけを先に作り、使いながら広げる進め方もできます。",
  },
  {
    q: "作ったシステムの改修や機能追加も、続けて頼めますか?",
    a: "はい。開発した同じチームが、稼働後の監視・改修・機能追加まで担当します。どこまでを保守の範囲にするかは、契約の前にお示しします。",
  },
  {
    q: "大阪以外の企業でも依頼できますか?",
    a: "可能です。打ち合わせはオンラインで完結できるため、全国の企業・店舗をご支援しています。",
  },
  {
    q: "相談は本当に無料ですか?",
    a: "初回相談・現状診断は無料です。診断の結果、当社のサービスが不要と判断した場合は正直にそうお伝えします。",
  },
  {
    q: "AIO対策とは何ですか?",
    a: "AIO(AI最適化)とは、ChatGPTやAI Overviewsなど生成AIの回答に自社の情報が引用・推薦されるよう最適化する、SEO・MEOに続く新しい検索対策です。当社は構造化データの実装から引用されるコンテンツ設計、AI検索での言及モニタリングまでを一貫して提供しています。",
  },
  {
    q: "どのサービスから始めればよいか分かりません。",
    a: "無料相談で現状を伺い、費用対効果の高い順に優先度をつけてご提案します。すべてを一度に始める必要はありません。",
  },
  {
    q: "費用はどのくらいかかりますか?",
    a: "サービスと規模により異なります。システム開発は、要件を伺ってから概算の費用と期間をご提示します。既製のソフトの導入などでは、AI導入補助金など負担を抑える制度の活用もあわせてご提案します。",
  },
];

// システム開発の要点。事業ページの特長（services.ts の points）を、同じ文を写さずに短くまとめたもの
const SYSDEV_POINTS = [
  { title: "小さく作って、先に動かす", body: "最小の構成で先に使い始め、現場の声を聞きながら機能を足します。" },
  { title: "入力し続けられる画面", body: "誰がどの場面で入力するかから考え、項目と手順を減らします。" },
  { title: "入力は一度で済むように", body: "今お使いのツールとつなぎ、同じ情報の二度打ちと数字のずれをなくします。" },
  { title: "稼働後の改修も、同じチームで", body: "仕様を知っている担当が、監視・改修・機能追加まで続けて引き受けます。" },
];

const COMPARE_ROWS: { label: string; seo: string; meo: string; aio: string }[] = [
  { label: "対策する場所", seo: "検索結果ページ", meo: "Googleマップ", aio: "AIの回答文" },
  { label: "ユーザーの行動", seo: "検索して比較する", meo: "近くの店舗を探す", aio: "AIに直接質問する" },
  { label: "目指す状態", seo: "検索上位に表示", meo: "地図上位で来店獲得", aio: "AIに引用・推薦される" },
  { label: "評価の軸", seo: "被リンク・コンテンツ品質", meo: "口コミ・情報の充実度", aio: "一次情報・構造化・実在性" },
  { label: "当社の対応", seo: "HP制作・メディア運用", meo: "運用代行(2,000件以上)", aio: "AIO運用代行" },
];

// 帯は事業データから作る。事業を増やせばここも自動で増える。
// ヒーロー下の帯。支援している業種を並べ、最後に「その他」を添える
const INDUSTRY_MARQUEE = [
  "歯科医院", "クリニック", "整骨院・接骨院", "介護", "不動産", "工務店・注文住宅", "リフォーム", "建設",
  "士業", "コンサル", "BtoB・SaaS", "IT企業", "製造業", "卸売業", "物流", "飲食店", "美容室", "小売",
  "ホテル・旅館", "フィットネス", "教室・スクール", "EC", "その他の業種も全国対応",
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(TOP_FAQ)} />

      {/* ヒーロー: 全画面の実写動画（ある街の一日）。どの業種の、どの時間にも仕組みが働いている、という筋 */}
      <section data-drone-zone data-area="メインビジュアル" data-area-id="hero" className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-white lg:min-h-[86svh]">
        <HeroVideo objectPosition="var(--hero-pos)" />
        {/* 読みやすさの覆い: 左（見出し）・上（ヘッダー）・下（業種の帯）だけを暗くし、中央の街は見せる */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgb(8 14 26 / 0.82) 0%, rgb(8 14 26 / 0.55) 38%, rgb(8 14 26 / 0.12) 70%, rgb(8 14 26 / 0.25) 100%), linear-gradient(180deg, rgb(8 14 26 / 0.55) 0%, transparent 22%, transparent 62%, rgb(8 14 26 / 0.75) 100%)",
          }}
        />

        {/* 最初の画面は見出し・ボタン・数字だけにする。以前は英字のラベル・3つの事業カード・お知らせまで並び、
            スマホでは最初の画面がそれだけで埋まっていた。事業の入口とお知らせは、すぐ下の区画にある */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-10 pt-24 md:pb-16 md:pt-24">
          <div className="w-full min-w-0 max-w-3xl">
            {/* スマホの下の余白は pb-10。見出しが4行になり、pb-16 のままでは業種の帯が最初の画面から19px 外れた（390×844） */}
            {/* システム開発が主役（運用者の決定 2026-12-07。見出しは運用者が選んだ B 案）。
                文節ごとに分けて渡し、語の途中で折り返さないようにする（SplitText は語ごとに1つの塊にする）。
                sm・md は2行（1行目 20字が枠の幅 768px に入る大きさ）。lg 以上は 38px では弱いため（運用者 2026-12-07）、
                文節で3行（9字・11字・15字）に組む。52px では画面に対して大きすぎた（運用者「もう少し小さく」2026-12-07）ので 44px。
                スマホは 7.2vw（文節で4行・最初の画面に収まる） */}
            <h1 className="text-[7.2vw] font-black leading-[1.28] tracking-tight [word-break:auto-phrase] [text-shadow:0_2px_30px_rgb(0_0_0/0.35)] sm:text-[1.85rem] md:text-[2.25rem] lg:text-[2.75rem] lg:leading-[1.25]">
              <SplitText text="自社の製品を" />
              <wbr />
              <SplitText text="作って" startIndex={6} />
              <br className="hidden lg:inline" />
              <wbr />
              <SplitText text="動かしている" startIndex={9} />
              <wbr />
              <SplitText text="チームが、" startIndex={15} />
              <br />
              <SplitText text="御社の" className="text-aqua" startIndex={20} />
              <wbr />
              <SplitText text="業務システムを" className="text-aqua" startIndex={23} />
              <wbr />
              <SplitText text="作ります。" className="text-aqua" startIndex={30} />
            </h1>
            {/* トップに来る人の大半は社名の検索（GSC・2026年10月・日本: トップの表示1,089回のうち「セブンセンシズ」を含む語が1,083回）で、
                用件は人によって違う。主のボタンはシステム開発の相談（種類を選んだ状態でフォームを開く）、
                経理BPOほかの用件は下の1行で分ける。詳しい説明はシステム開発のページに置き、ここは要約だけにする */}
            <p className="mt-6 max-w-lg text-[15px] leading-[1.9] text-white/85 md:mt-7 md:text-base">
              受発注・顧客管理・在庫などの業務システムから、AIを組み込んだWebアプリまで。<mark className="marker-dark">要件定義から稼働後の改修まで、同じチーム</mark>が担当する大阪の会社です。
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center md:mt-10">
              <Link
                href="/contact"
                data-entry-s="system-development"
                className="rounded-full bg-gold-bright px-10 py-4 text-center text-sm font-bold text-ink shadow-lift transition-transform hover:-translate-y-0.5"
              >
                システム開発を無料で相談する
              </Link>
              <Link
                href="/services/system-development"
                data-cta="top_hero_system-development"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-aqua hover:text-aqua"
              >
                システム開発の詳細を見る
              </Link>
            </div>
            <p className="mt-5 text-[13px] leading-7 text-white/75">
              ほかのご用件:
              <Link href="/services/keiri-bpo" data-cta="top_hero_keiri-bpo" className="mx-1.5 inline-block font-bold text-white underline decoration-white/40 underline-offset-4 hover:text-aqua">
                経理・記帳の代行
              </Link>
              ／
              <Link href="/services/aio" data-cta="top_hero_aio" className="mx-1.5 inline-block font-bold text-white underline decoration-white/40 underline-offset-4 hover:text-aqua">
                集客（AI検索・MEO）
              </Link>
              ／
              <Link href="/services/ai-subsidy" data-cta="top_hero_ai-subsidy" className="mx-1.5 inline-block font-bold text-white underline decoration-white/40 underline-offset-4 hover:text-aqua">
                補助金
              </Link>
              ／
              <Link href="/#selfcheck" className="mx-1.5 inline-block font-bold text-white underline decoration-white/40 underline-offset-4 hover:text-aqua">
                無料のセルフチェック
              </Link>
            </p>
            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-5">
              {/* 1つ目は見出しの「自社の製品」の中身。ヘッダーの「自社プロダクト」の3つ（ラクシフトAI・AIO（SEO）対策エージェント・経理システム（セルフ版））。
                  以前の「補助上限350万円」は、下の補助金の帯にある */}
              {[
                { n: 3, unit: "製品", label: ["自社", "プロダクト"] },
                { n: 3200, unit: "件", label: ["AIO・SEO・MEOの", "累計支援"] },
                { n: services.length, unit: "事業", label: ["一気通貫で", "支援"] },
              ].map((s) => (
                <div key={s.unit} className="flex flex-col">
                  {/* スマホの3列では語の途中で折れていた（「通算支/援」）。折れる位置を決めておく */}
                  <dt className="order-last mt-2 text-xs leading-5 text-white/75">
                    {s.label.map((l) => (
                      <span key={l} className="inline-block">{l}</span>
                    ))}
                  </dt>
                  <dd className="num text-2xl font-bold leading-none md:text-3xl">
                    <CountUp value={s.n} duration={1.6} />
                    <span className="ml-0.5 text-sm text-aqua">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* 支援している業種の帯。ここに無い業種も全国対応 */}
        <div className="relative z-10" aria-label="対応している業種">
          <div className="overflow-hidden border-t border-white/15 bg-ink/40 py-4 backdrop-blur-md">
            <div className="flex">
              <div className="animate-marquee flex shrink-0 items-center">
                {[...INDUSTRY_MARQUEE, ...INDUSTRY_MARQUEE].map((m, i) => (
                  <span key={i} aria-hidden={i >= INDUSTRY_MARQUEE.length} className="flex shrink-0 items-center whitespace-nowrap">
                    <span className="text-[0.86rem] font-bold tracking-wide text-white">{m}</span>
                    <span aria-hidden className="mx-7 h-1 w-1 rounded-full bg-aqua/70" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 開発の実績（運用者 2026-12-07「これの上に今まで受けた実績出すこと」） */}
      <DevRecord />

      {/* システム開発の要約（運用者の決定 2026-12-07: システム開発を主役に）。部品は既存のもの（区画の型は下の AI検索対策、
          札は事業ページの特長と同じ）。詳しい説明・お悩み・取り組み例・質問は事業ページに置き、ここは要点と入口だけにする */}
      <section id="system-development" data-area="システム開発" data-area-id="sysdev" className="relative scroll-mt-24 overflow-hidden border-b border-line bg-mist py-24 md:py-32" aria-labelledby="sysdev-heading">
        <div className="relative mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr]">
            <SectionHead
              id="sysdev-heading"
              title="受発注・顧客・在庫の管理を、御社のやり方のままシステムに"
              lead="同じ数字を何度も打ち直す作業や、あの人しか分からないExcelをなくします。==市販のツールで足りる場合は、作らずにそちらをおすすめします。=="
            />
            <Reveal delay={0.1}>
              <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                <Photo src="/images/svc/system-development-3.webp" alt="白い机で、開発の担当と依頼主がタブレットの画面の案を指でたどって決める" sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </figure>
            </Reveal>
          </div>
          <ol className="m-rail mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
            {SYSDEV_POINTS.map((p, i) => (
              <li key={p.title} className="h-full">
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-2xl border border-line bg-white p-7 shadow-card">
                    <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-pulse/10">
                      <span className="h-3 w-3 rounded-full bg-gradient-to-br from-pulse to-aqua" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold leading-relaxed">{p.title}</h3>
                    <p className="mt-3 text-[15px] leading-[1.9] text-slate">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Reveal delay={0.12}>
              <Link
                href="/contact"
                data-entry-s="system-development"
                  className="rounded-full bg-gold-bright px-8 py-3.5 text-sm font-bold text-ink shadow-card transition-transform hover:-translate-y-0.5"
              >
                システム開発を無料で相談する
              </Link>
            </Reveal>
            <Reveal delay={0.18}>
              <Link
                href="/services/system-development#examples"
                  className="rounded-full border border-ink/20 px-8 py-3.5 text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
              >
                取り組み例を見る
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 開発・事業づくりの相談は、当社の顧問 YW のサイト（CONFLUX PARTNERS）へ */}
      <DevPartnerBand />

      {/* 進め方 */}
      <section id="process" data-area="進め方" data-area-id="process" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr]">
            <SectionHead
              title="ご相談から成果まで、4つのステップ"
              lead="どのサービスも、いきなり契約から始まることはありません。まず現状を診断し、==効果の見込みを数字で確認==してから進めます。"
            />
            <Reveal delay={0.1}>
              <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                <Photo src="/images/scene-process.webp" alt="オンラインの相談で、画面の相手の話をメモに取る当社の担当" sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </figure>
            </Reveal>
          </div>
          <div className="mt-12">
            <FlowSteps
              steps={[
                { title: "無料相談", body: "課題と現状をオンラインで伺います。所要30〜60分です。" },
                { title: "診断・ご提案", body: "現状分析をもとに、施策の優先度と費用対効果をご提示します。" },
                { title: "実装・構築", body: "契約後、専任チームが設計から実装までを進めます。" },
                { title: "運用・改善", body: "月次レポートで成果を可視化し、改善を積み重ねます。" },
              ]}
            />
          </div>
          <Reveal delay={0.1} className="mt-10 flex justify-center">
            <Link
              href="/contact"
              data-cta="top_process_contact"
              className="rounded-full bg-gold-bright px-10 py-4 text-center text-sm font-bold text-ink shadow-card transition-transform hover:-translate-y-0.5"
            >
              まず無料相談で話してみる
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 事業: 全体像の図（困りごと → 効く事業）と、事業ごとの入口 */}
      {/* 以前は右に飾りのネットワーク図を置いていたが、経理BPOが入っておらず、どれが何に効くかも読み取れなかった */}
      <section id="services" data-area="事業" data-area-id="services" className="scroll-mt-24 border-y border-line bg-mist" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-5 pt-20 md:pt-28">
          <SectionHead
            id="services-heading"
            title={`${services.length}つの事業が、ひとつにつながる`}
            lead={`集客・経理と社内業務・補助金の3つの領域に、${services.length}つの事業があります。==困りごとから、効く事業を選べます==。どれを選んでも、窓口はひとつのチームです。`}
          />
          <div className="mt-12">
            <BusinessMap />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-14 md:pb-28 md:pt-16">
          <BusinessShowcase />
          <Reveal delay={0.2}>
            <Link
              href="/contact"
              className="group mt-4 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-ink p-8 text-white md:flex-row md:items-center md:p-10"
            >
              <span>
                <span className="mt-3 block text-2xl font-black leading-snug md:text-3xl">
                  どの事業が合うか、無料で診断します。
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gold-bright px-7 py-3.5 text-sm font-bold text-ink transition-transform group-hover:-translate-y-0.5">
                相談してみる
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 数字の壁 */}
      <section id="numbers" data-area="数字" data-area-id="numbers" className="relative scroll-mt-24 overflow-hidden bg-ink py-24 text-white md:py-36" aria-labelledby="numbers-heading">
        <div aria-hidden className="grid-field-dark absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 70% at 85% 15%, rgb(28 63 124 / 0.4), transparent 60%), radial-gradient(ellipse 40% 50% at 8% 90%, rgb(116 199 214 / 0.12), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5">
          <Reveal>
            <p aria-hidden className="eyebrow !text-aqua" />
            <h2 id="numbers-heading" className="mt-3 text-3xl font-bold md:text-5xl">
              成果は、数字で語る。
            </h2>
          </Reveal>
          {/* 数字ごとに、中身が一目で分かる小さな図を添える（推移・割合・前後・内訳・削減の目安・対象） */}
          <NumberWall />
        </div>
      </section>

      {/* データセクション */}
      <section id="data" data-area="実践データ" data-area-id="data" className="relative scroll-mt-24 bg-paper py-24 md:py-32" aria-labelledby="data-heading">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            title="累計3,200件の支援が生んだ、実践データ"
            lead="2019年から積み上げてきた、AIO・SEO・MEOの支援の現場データです。業種の内訳と順位の表は、そのうちMEOの運用（2,000件以上）から取ったものです。==この蓄積が、全事業の土台==です。"
          />
          <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="rounded-2xl border border-line bg-raise p-6 shadow-card md:p-8">
              <GrowthChart />
            </Reveal>
            <div className="grid gap-6">
              <Reveal delay={0.1} className="rounded-2xl border border-line bg-raise p-6 shadow-card md:p-8">
                <IndustryBars />
              </Reveal>
            </div>
          </div>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_1.4fr]">
            <Reveal delay={0.05} className="grid grid-cols-2 gap-3 rounded-2xl border border-line bg-raise p-5 shadow-card md:gap-6 md:p-8">
              <GaugeDonut value={86.5} label="SEO運用の契約継続率" sub="契約74件・1年以内の解約で判定" />
              <GaugeDonut value={87} label="上位3位以内 到達率" sub="主要キーワード・90日" />
            </Reveal>
            <Reveal delay={0.12}>
              <RankTable />
            </Reveal>
          </div>
          <Reveal delay={0.15} className="mt-8 text-center">
            <Link href="/services/meo" className="tap gap-2 text-sm font-bold text-pulse underline-offset-4 hover:underline">
              MEO運用代行の詳細を見る
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 無料セルフチェック (相談の手前の入口) */}
      <SelfCheckBand />

      {/* AIO / 検索対策の権威セクション */}
      <section id="aio" data-area="AI検索対策" data-area-id="aio" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-mist py-24 md:py-32" aria-labelledby="aio-heading">
        <div className="relative mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr]">
            <SectionHead
              title="検索対策の「第三の時代」を、先導する"
              lead="ユーザーはGoogleで調べる前に、ChatGPTに聞き始めています。SEO・MEOに続く第三の検索対策「AIO(AI最適化)」に、==いま着手する企業が次の集客を制します==。"
            />
            <Reveal delay={0.1}>
              <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
                <Photo src="/images/scene-aio.webp" alt="通勤の電車で、スマートフォンのAIに質問して答えを読む会社員" sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[45%_center]" />
              </figure>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mt-12 overflow-x-auto rounded-2xl border border-line shadow-card">
            <table className="w-full min-w-[680px] border-collapse bg-raise text-sm">
              <caption className="sr-only">SEO・MEO・AIOの比較表</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-40 p-5 text-left text-xs font-medium text-slate">
                    比較項目
                  </th>
                  <th scope="col" className="p-5 text-left">
                    <span className="font-data text-base font-bold text-slate">SEO</span>
                    <span className="mt-1 block text-xs font-normal text-slate">従来の検索対策</span>
                  </th>
                  <th scope="col" className="p-5 text-left">
                    <span className="font-data text-base font-bold text-ink">MEO</span>
                    <span className="mt-1 block text-xs font-normal text-slate">地図検索対策</span>
                  </th>
                  <th scope="col" className="bg-pulse/5 p-5 text-left">
                    <span className="font-data text-base font-bold text-pulse">AIO</span>
                    <span className="mt-1 block text-xs font-normal text-slate">AI検索対策 — いまここ</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0">
                    <th scope="row" className="p-5 text-left text-xs font-medium text-slate">
                      {row.label}
                    </th>
                    <td className="p-5 text-slate">{row.seo}</td>
                    <td className="p-5">{row.meo}</td>
                    <td className="bg-pulse/5 p-5 font-medium text-ink">{row.aio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Reveal delay={0.12}>
              <Link
                href="/services/aio"
                  className="rounded-full border border-pulse bg-white px-8 py-3.5 text-sm font-bold text-pulse transition-colors hover:bg-pulse hover:text-white"
              >
                AIO運用代行を見る
              </Link>
            </Reveal>
            <Reveal delay={0.18}>
              <Link
                href="/services/meo"
                  className="rounded-full border border-ink/20 px-8 py-3.5 text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
              >
                MEO運用代行を見る
              </Link>
            </Reveal>
            <Reveal delay={0.24}>
              <a
                href={site.labUrl}
                target="_blank"
                rel="noopener"
                  className="rounded-full border border-ink/20 px-8 py-3.5 text-sm font-bold text-ink transition-colors hover:border-pulse hover:text-pulse"
              >
                AI集客ラボ (運営メディア) ↗
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 導入事例 */}
      <section id="cases" data-area="導入事例" data-area-id="cases" className="scroll-mt-24 border-t border-line bg-mist py-24 md:py-32" aria-labelledby="cases-heading">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            title="数字が動いた、3つの現場"
            lead="規模も業種も違う3社。共通しているのは、==施策を数字で設計し、数字で報告した==ことです。"
          />
          <p className="mt-3 text-xs text-slate">※ 写真はイメージです（支援先の写真ではありません）。</p>
          <div className="m-rail mt-12 grid gap-6 lg:grid-cols-3">
            {cases.map((cs, i) => (
              <Reveal key={cs.industry} delay={(i % 3) * 0.09}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-raise shadow-card">
                  <figure className="relative aspect-[16/9] w-full">
                    <Image src={CASE_PHOTO[cs.industry] ?? "/images/case-seizou.webp"} alt={`${cs.industry}の現場のイメージ`} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
                  </figure>
                  <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
                      {cs.industry}
                    </span>
                    <Link href={`/services/${cs.slug}`} className="inline-flex min-h-9 items-center text-xs font-bold text-pulse hover:underline">
                      {cs.service} →
                    </Link>
                  </div>
                  <h3 className="mt-5 text-lg font-black leading-relaxed md:text-xl">{cs.headline}</h3>

                  <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-mist/70 p-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate">導入前</p>
                      <p className="mt-1 text-sm font-medium leading-7 text-slate">{cs.before}</p>
                    </div>
                    <svg width="22" height="14" viewBox="0 0 34 20" aria-hidden className="shrink-0 text-pulse">
                      <path d="M2 10h24M20 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-pulse">導入後</p>
                      <p className="mt-1 text-sm font-bold leading-7 text-ink">{cs.after}</p>
                    </div>
                  </div>

                  <p className="mt-5 leading-none">
                    <span className="num text-4xl font-bold md:text-5xl">{cs.metric.value}</span>
                    <span className="ml-1 text-base font-bold text-pulse">{cs.metric.suffix}</span>
                    <span className="mt-2 block text-xs text-slate">{cs.metric.label}</span>
                  </p>

                  <p className="mt-5 text-sm leading-7 text-slate">{cs.body}</p>

                  {cs.voice && (
                  <figure className="mt-auto border-t border-line pt-5">
                    <blockquote className="text-sm leading-7 text-ink">
                      <span className="font-data mr-1.5 text-base font-bold text-pulse">&ldquo;</span>
                      {cs.voice}
                    </blockquote>
                    <figcaption className="mt-2.5 text-xs text-slate">— {cs.industry} ご担当者様</figcaption>
                  </figure>
                  )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ステートメント */}
      <section id="vision" data-area="ステートメント" data-area-id="vision" className="relative scroll-mt-24 overflow-hidden py-24 md:py-36">
        <div className="relative mx-auto max-w-7xl px-5 text-center">
          <Reveal>
            <p className="mx-auto max-w-4xl text-2xl font-black leading-[1.8] md:text-5xl md:leading-[1.7]">
              成果は、<mark className="marker">数字</mark>で語る。
              <br />
              集客は、<span className="text-pulse">AI</span>で仕組みにする。
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-10 max-w-2xl text-[15px] leading-[1.9] text-slate md:text-base">
              私たちは「頑張ります」とは言いません。支援実績・継続率・改善率——すべての仕事を
              <mark className="marker">数字で設計し、数字で報告</mark>
              します。現場で積み上げた実践データを、誰でも再現できる仕組みへ。それがセブンセンシズの仕事です。
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <figure className="group relative mx-auto mt-14 aspect-[16/9] max-w-6xl overflow-hidden rounded-[2rem] shadow-lift md:mt-20 md:aspect-[21/9]">
              <Photo
                src="/images/scene-vision.webp"
                alt="机の上の、印刷した月次の報告書のグラフと付箋"
                sizes="(min-width: 1280px) 1152px, calc(100vw - 2.5rem)"
                className="object-cover object-[50%_40%] transition-transform duration-[1600ms] ease-out group-hover:scale-[1.03]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
              <figcaption className="absolute bottom-5 left-6 text-left text-white md:bottom-8 md:left-10">
                <span className="mt-2 block text-base font-bold md:text-2xl">現場のデータを、仕組みに。</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 現場写真 + 代表メッセージ */}
      <section id="field" data-area="現場と代表" data-area-id="field" className="relative scroll-mt-24 overflow-hidden bg-ink py-24 text-white md:py-32" aria-labelledby="field-heading">
        <div aria-hidden className="grid-field-dark absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <Reveal>
                <p aria-hidden className="eyebrow !text-aqua" />
                <h2 id="field-heading" className="mt-3 text-3xl font-bold md:text-5xl">
                  机上ではなく、現場から。
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-[1.9] text-white/65 md:text-base">
                  全国でのセミナー登壇や店舗支援の現場——累計3,200件の支援と向き合ってきたのは、資料の中ではなく現場です。だから私たちの提案は、机上の空論になりません。
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <figure className="mt-8 border-l-2 border-aqua pl-6">
                  <blockquote className="text-base font-bold leading-9 md:text-lg">
                    「成功に必要なのは、プロの知見と、運を活かす提案。
                    <br />
                    その両方を届けるのが、セブンセンシズです。」
                  </blockquote>
                  <figcaption className="mt-3 text-xs text-white/50">
                    代表取締役 {site.ceo}
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={0.2}>
                <Link
                  href="/company"
                  className="tap mt-8 gap-2 text-sm font-bold text-aqua underline-offset-4 hover:underline"
                >
                  代表メッセージ・会社概要を見る
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </Link>
              </Reveal>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Reveal className="col-span-2">
                <Image
                  src="/images/seminar-2.jpg"
                  alt="セブンセンシズ代表によるGoogleビジネスプロフィール活用セミナーの登壇風景"
                  width={700}
                  height={525}
                  className="aspect-[16/10] w-full rounded-2xl object-cover shadow-lift"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <Image
                  src="/images/seminar-1.jpg"
                  alt="経営者向け勉強会で店舗集客を解説する様子"
                  width={700}
                  height={525}
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </Reveal>
              <Reveal delay={0.16}>
                <Image
                  src="/images/seminar-3.jpg"
                  alt="セミナーで質疑応答に応える代表"
                  width={700}
                  height={525}
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 補助金バンド */}
      <section id="subsidy" data-area="補助金" data-area-id="subsidy" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="subsidy-heading">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            {/* 白の面が2つ続いて単調になるうえ、内容もお金の話なので、
                この帯だけ金の淡い面にして視線を止める */}
            <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-gold/25 bg-gold-tint p-8 shadow-card md:grid-cols-[1.4fr_1fr] md:p-12">
              <div>
                <p className="eyebrow">AI導入補助金</p>
                <h2 id="subsidy-heading" className="mt-3 text-2xl font-bold md:text-4xl">
                  受発注・会計ソフトなら、
                  <br className="sm:hidden" />
                  <mark className="marker">最大350万円の枠</mark>が使えます
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.9] text-slate">
                  当社はAI導入補助金のベンダーとして、申請支援から導入・実績報告までを一貫対応。受発注ソフト・会計ソフトを対象とする枠なら補助上限は350万円です。「制度が複雑で諦めていた」企業こそご相談ください。8問・3分の無料診断で、活用できる制度がすぐ分かります。
                </p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <figure className="relative mb-2 aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-card md:max-w-sm">
                  <Photo src="/images/scene-subsidy.webp" alt="申請書の下書きに赤を入れる、社長と当社の担当の手元" sizes="(min-width: 768px) 24rem, 100vw" className="object-cover" />
                </figure>
                <Link
                  href="/services/ai-subsidy"
                  className="rounded-full border border-pulse bg-white px-10 py-5 text-center text-base font-bold text-pulse transition-colors hover:bg-pulse hover:text-white"
                >
                  補助金支援の詳細を見る
                </Link>
                <a
                  href={site.lpUrl}
                  target="_blank"
                  rel="noopener"
                  className="text-center text-xs font-bold text-pulse underline-offset-4 hover:underline"
                >
                  まず無料診断で確かめる（8問・3分） ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" data-area="よくある質問" data-area-id="faq" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="faq-heading">
        {/* ほかの区画と同じ幅・同じ左端。見出しを左、質問を右に並べる（中央寄せの細い列だけ浮いていた） */}
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead title="よくあるご質問" />
          </div>
          <div>
            <FaqList items={TOP_FAQ} />
          </div>
        </div>
      </section>

      {/* お知らせ */}
      <section id="news" data-area="お知らせ" data-area-id="news" className="scroll-mt-24 border-t border-line bg-mist py-16 md:py-20" aria-labelledby="news-heading">
        <div className="mx-auto max-w-5xl px-5">
          <SectionHead title="お知らせ" />
          <div className="mt-10 grid gap-3">
            {news.map((n, i) => (
              <Reveal key={n.slug} delay={i * 0.06}>
                <Link
                  href={`/news/${n.slug}`}
                  className="group flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-line bg-raise px-6 py-5 shadow-card transition-colors hover:border-pulse/40"
                >
                  <time dateTime={n.dateISO} className="num text-xs text-slate">
                    {n.date}
                  </time>
                  <span className="rounded-full bg-pulse/10 px-3 py-0.5 text-xs font-bold text-pulse">
                    {n.category}
                  </span>
                  <span className="flex-1 basis-full text-sm font-medium group-hover:text-pulse sm:basis-auto">
                    {n.title}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15} className="mt-8 text-center">
            <Link href="/news" className="tap gap-2 text-sm font-bold text-pulse underline-offset-4 hover:underline">
              お知らせ一覧を見る
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
