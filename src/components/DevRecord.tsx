import Link from "next/link";
import { Reveal } from "@/components/motion";
import { services } from "@/lib/services";
import { rakushift } from "@/lib/rakushift";
import { pipeline } from "@/lib/autopipeline";

// システム開発の要約の上に置く「作ってきたもの」（運用者 2026-12-07「これの上に今まで受けた実績出すこと」）。
// 受託の案件の台帳が無いので、載せるのは確かめられるものだけ: 自社で作って動かしている製品3つと、
// 事業ページの取り組み例（社名を伏せたもの）。受託の件数・社名は、運用者から中身が届くまで書かない。

const sysdev = services.find((s) => s.slug === "system-development")!;

const PRODUCTS = [
  { href: "/rakushift", name: rakushift.name, kind: "シフト作成のWebサービス", body: rakushift.catch + "希望と勤務条件から、労働基準法を守ったシフトを組みます。" },
  { href: "/aio-agent", name: pipeline.name, kind: "記事を書いて出し続けるAI", body: "キーワード選定から執筆・審査・公開・順位の集計まで毎日自動で動きます。当社のメディアもこれで運営しています。" },
  { href: "/services/keiri-bpo", name: "経理システム（セルフ版）", kind: "記帳から年末調整までの業務システム", body: "当社の経理BPOの担当者が毎日使っているシステムです（開発：YW／CONFLUX PARTNERS）。" },
];

// スマホは横に送る1列（次の札の端を見せて、続きがあると分かるようにする）。縦に6枚並べると約2,100pxあった。
// 1枚ずつ出てくる動きは、横に隠れた札では止まって見えなくなるので、列全体に1つだけ付ける
const ROW = "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:thin] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0";
const CELL = "w-[82%] shrink-0 snap-start md:w-auto";

export default function DevRecord() {
  return (
    <section id="dev-record" data-area="開発の実績" data-area-id="dev-record" className="scroll-mt-24 border-b border-line bg-paper py-14 md:py-24" aria-labelledby="dev-record-heading">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <p className="eyebrow">開発の実績</p>
          <h2 id="dev-record-heading" className="mt-3 text-2xl font-black leading-snug md:text-4xl">
            これまでに作ってきたシステム
          </h2>
        </Reveal>

        <Reveal className="mt-8 md:mt-10">
        <ul className={ROW} tabIndex={0} aria-label="自社プロダクト（横に送れます）">
          {PRODUCTS.map((p) => (
            <li key={p.href} className={CELL}>
                <Link href={p.href} className="group flex h-full flex-col rounded-2xl border border-line bg-raise p-6 shadow-card transition-colors hover:border-pulse/40 md:p-7">
                  <span className="text-xs font-bold text-gold-deep">自社プロダクト・{p.kind}</span>
                  <span className="mt-2 text-lg font-black leading-snug text-ink">{p.name}</span>
                  <span className="mt-3 text-[14px] leading-7 text-slate">{p.body}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-pulse">
                    詳しく見る
                    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </span>
                </Link>
            </li>
          ))}
        </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mt-10 text-lg font-black md:mt-14 md:text-xl">業務システムの取り組み例</h3>
        </Reveal>
        <Reveal className="mt-5">
        <ol className={ROW} tabIndex={0} aria-label="業務システムの取り組み例（横に送れます）">
          {sysdev.examples!.map((e) => (
            <li key={e.situation} className={CELL}>
                <div className="flex h-full flex-col rounded-2xl bg-mist p-6 md:p-7">
                  <p className="text-xs font-bold text-faint">以前</p>
                  <p className="mt-1 text-[14px] leading-7 text-ink">{e.situation}</p>
                  <p className="mt-4 text-xs font-bold text-faint">作ったもの</p>
                  <p className="mt-1 text-[14px] leading-7 text-ink">{e.action}</p>
                  <p className="mt-4 text-xs font-bold text-pulse">変わったこと</p>
                  <p className="mt-1 text-[14px] font-bold leading-7 text-ink">{e.result}</p>
                </div>
            </li>
          ))}
        </ol>
        </Reveal>
        <p className="mt-4 text-xs leading-6 text-faint">
          ※ 守秘義務のため、お客様が特定される情報は伏せています。近い業種の事例は、無料相談でご案内します。
        </p>
      </div>
    </section>
  );
}
