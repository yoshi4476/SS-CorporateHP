"use client";

import { useEffect, useRef } from "react";
import { SITE_HEALTH } from "@/lib/siteHealth";
// 見た目は部品と同じファイル（AI集客ラボと共通）を組み立てに入れる
import "../../public/site-health/site-health.css";

// Webサイト健康診断の画面（public/site-health/site-health.js が .sh[data-sh-mode] に描く）。
// 部品は読み込まれたときに1回だけ描くので、React が描き終えてから読み込む（先に描くと水和で消される）。
// ページを移って戻ったときも描けるよう、毎回別の URL で読み込み直す。開発時の二重実行は印で止める
let loads = 0;

export default function SiteHealth({ mode }: { mode: "tool" | "sample" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.shMounted) return;
    el.dataset.shMounted = "1";
    const s = document.createElement("script");
    s.type = "module";
    s.src = `/site-health/site-health.js?m=${++loads}`;
    document.body.appendChild(s);
  }, []);

  const data =
    mode === "tool"
      ? { "data-api": "https://ai.7senses.co.jp", "data-privacy": "/privacy", "data-sample": SITE_HEALTH.sample }
      : { "data-tool": SITE_HEALTH.href, "data-pdf": SITE_HEALTH.pdf };

  return (
    <>
      <div ref={ref} className="sh" data-sh-mode={mode} data-provider={SITE_HEALTH.provider} {...data}>
        <noscript>
          {mode === "tool" ? (
            <p>この診断は JavaScript を使います。ブラウザの設定で JavaScript を有効にしてください。</p>
          ) : (
            <p>
              見本の表示には JavaScript を使います。<a href={SITE_HEALTH.pdf}>見本のPDF</a>もご覧いただけます。
            </p>
          )}
        </noscript>
      </div>
    </>
  );
}
