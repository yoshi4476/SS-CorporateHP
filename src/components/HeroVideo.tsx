"use client";

// ヒーローの全画面動画（システム開発の相談→設計→現場で使う→結果の4場面・18秒。2026-12-07 に街の場面から替えた）と、右下の札。
// 札は以前、場面に合わせて「ある街の一日」（05:40 街が、目を覚ます…）を6枚入れ替えていたが、
// 運用者の決定（「ある街の1日はいらない。リードを取れるものに、システム開発をメインに」2026-12-07）で、
// システム開発のよくある依頼と相談の入口を出す1枚に固定した。4.5秒ごとに替わると相談の入口が6回に1回しか出ず、
// 読み切る前に消えるため。札の部品と見た目は前のまま。
// 動きを控える設定の人には動画を出さず静止画だけにする。

import { useEffect, useRef, useState } from "react";

// 札の中身。依頼の型は事業ページの「代表的なご依頼内容」（services.ts の menu）から取る。数字は書かない
const CARD = {
  label: "システム開発の無料相談",
  note: "オンライン・30〜60分",
  heading: "よくあるご依頼",
  // 札の幅（25rem）で語の途中で折れないよう、2行に分けておく
  job: ["受発注・在庫・顧客管理を、", "ひとつの仕組みに"],
  cta: "システム開発を相談する",
  chipsLabel: "ほかにも",
  chips: ["集計の自動化", "AIで要約・分類", "既存システムの改修", "API連携"],
};

export default function HeroVideo({ objectPosition = "center" }: { objectPosition?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setStill(mq.matches);
      if (mq.matches) ref.current?.pause();
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // 動画はページの読み込みが終わってから読む（最初の画面は軽い静止画で出す）。
  // 全画面の動画を先に読むと、スマホで主要部分が出るまで5秒かかっていた。スマホには小さい動画を渡す
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (still) return;
    const small = window.matchMedia("(max-width: 900px)").matches;
    // <source> を2つ並べると、両方の形式を読みに行くことがあった（スマホの計測で webm と mp4 の各 1.6MB）。再生できる方を1つだけ渡す
    const pick = () => {
      const webm = !!ref.current?.canPlayType('video/webm; codecs="vp9"');
      setSrc(`/videos/hero${small ? "-m" : ""}.${webm ? "webm" : "mp4"}`);
    };
    // スマホは最初の操作（タップ・スクロール・キー）の後に読む。読み込みの後に読むと、操作しない人にも 0.8MB の動画を送り、
    // 健康診断の速度でページの重さが 2.2MB（目安 1.6MB）になっていた（2026-12-07）。データ節約・2G では読まない
    if (small) {
      const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      if (c?.saveData || /2g/.test(c?.effectiveType ?? "")) return;
      const ev = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"];
      const go = () => {
        ev.forEach((e) => window.removeEventListener(e, go, true));
        pick();
      };
      ev.forEach((e) => window.addEventListener(e, go, { capture: true, passive: true }));
      return () => ev.forEach((e) => window.removeEventListener(e, go, true));
    }
    const later = () => window.setTimeout(pick, 600);
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => window.removeEventListener("load", later);
  }, [still]);
  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.load();
    v.play().catch(() => {});
  }, [src]);

  return (
    <>
      {/* 最初に出す静止画（主要部分）。スマホは小さい版を読む */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/videos/hero-poster.webp"
        srcSet="/videos/hero-poster-960.webp 960w, /videos/hero-poster.webp 1600w"
        sizes="100vw"
        alt="打ち合わせ室で、依頼主と開発の担当が受発注と在庫の一覧を見て話す"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition }}
      />
      {!still && (
        <video
          ref={ref}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition }}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          src={src ?? undefined}
          onPlaying={() => setPlaying(true)}
        />
      )}

      {/* 右下の札: システム開発の相談 → よくある依頼 → 相談の入口（種類を選んだ状態でフォームを開く） → ほかの依頼の型。
          スマホでは見出し・ボタン・数字の下に重なり、最初の画面を詰まらせていたので出さない。
          入口なので、動きを控える設定の人にも出す。
          重なり順は見出しの枠（z-10・全幅・透明）より上にする。以前の z-[6] では枠が札を覆い、札のリンクが押せなかった
          （札と見出しの文字は重ならないので、見た目は変わらない） */}
      <div className="absolute bottom-24 right-10 z-[11] hidden w-[25rem] md:block lg:right-14">
        <div className="hero-scene-caption rounded-2xl border border-white/15 bg-ink/55 p-4 text-white shadow-lift backdrop-blur-md md:p-5">
          <p className="flex items-center gap-3 text-xs">
            <span className="font-bold tracking-[0.18em] text-aqua">{CARD.label}</span>
            <span className="font-bold text-white/80">{CARD.note}</span>
          </p>
          <p className="mt-3 border-t border-white/15 pt-3 text-xs font-bold tracking-[0.18em] text-white/55">{CARD.heading}</p>
          <p className="mt-1.5 text-lg font-black leading-snug md:text-xl">
            {CARD.job[0]}
            <br />
            {CARD.job[1]}
          </p>
          <a href="/contact" data-entry-s="system-development" className="mt-1 inline-flex min-h-9 items-center gap-1.5 text-xs font-bold text-aqua hover:underline">
            {CARD.cta}
            <span aria-hidden>→</span>
          </a>
          <p className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-bold text-white/55">{CARD.chipsLabel}</span>
            {CARD.chips.map((w) => (
              <span key={w} className="rounded-full bg-white/12 px-2.5 py-1 text-[0.7rem] font-bold">{w}</span>
            ))}
          </p>
        </div>
      </div>
    </>
  );
}
