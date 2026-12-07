"use client";

// 初回イントロ: 黒一色にロゴを出し、カウンター 0→100 の後に上方向へワイプして本編へ。
// セッション中は1回のみ。reduced-motion では表示しない。
//
// カウンターは毎フレーム setState すると React の再描画が60回/秒走り、
// 裏で動く3Dの初期化と重なって画面が固まる。DOMを直接書き換えて再描画を避ける。

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

// 幕は全体で0.8秒まで（数え300ms＋ワイプ0.4秒。描き始めの1〜2コマを足して実測0.75秒前後）。
// 以前は2.7秒で、本編を待たせていた（運用者の決定 2026-12-07）
const DURATION = 300; // カウント時間 (ms)
const HOLD = 0;

export default function IntroLoader() {
  const [state, setState] = useState<"hidden" | "count" | "done">("hidden");
  const numRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const off = () => document.documentElement.classList.remove("ss-intro-pending");
    if (sessionStorage.getItem("ss-intro")) return off();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return off();
    // スマホでは出さない（初回の1.5秒、主要部分が隠れて表示が5秒かかっていた）
    if (window.matchMedia("(max-width: 900px)").matches) return off();
    sessionStorage.setItem("ss-intro", "1");
    setState("count");
  }, []);

  // 自分の覆いが描かれた時点で、head のスクリプトが付けた目隠しを外す。
  // 先に外すと本編が一瞬見え、後に外すと最後のワイプが隠れる
  useLayoutEffect(() => {
    if (state !== "hidden") document.documentElement.classList.remove("ss-intro-pending");
  }, [state]);

  useEffect(() => {
    if (state !== "count") return;
    document.documentElement.style.overflow = "hidden";

    const start = performance.now();
    let raf = 0;
    let timer = 0;
    let last = -1;

    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      const n = Math.round(p * 100);
      if (n !== last) {
        last = n;
        if (numRef.current) numRef.current.firstChild!.textContent = String(n).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${n / 100})`;
      }
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timer = window.setTimeout(() => {
          setState("done");
          document.documentElement.style.overflow = "";
        }, HOLD);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, [state]);

  if (state === "hidden") return null;

  return (
    <div className={`intro ${state === "done" ? "is-done" : ""}`} aria-hidden>
      <div className="intro-mark">
        <Image
          src="/images/logo-jp.png"
          alt=""
          width={560}
          height={200}
          priority
          className="logo-invert h-auto w-[min(60vw,26rem)]"
        />
        <p className="intro-tag">Osaka / AI Consulting &amp; Digital Marketing</p>
      </div>
      <div className="intro-progress">
        <div className="intro-bar">
          <i ref={barRef} style={{ transform: "scaleX(0)" }} />
        </div>
        <p ref={numRef} className="intro-num">
          {"000"}
          <span>%</span>
        </p>
      </div>
    </div>
  );
}
