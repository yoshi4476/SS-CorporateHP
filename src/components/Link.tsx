"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

// サイト内のリンク。画面に入っただけでは先読みせず、マウスが乗った・指が触れたときだけ先読みする。
// 既定の next/link は画面に入ったリンクを全部先読みし、スマホでトップを読むだけで54件・1.9MBを取っていた
// （2026-12-07 の本番の実測）。押す直前に取りに行くので、ページを移る速さはほぼ変わらない。
// 型は Next.js の案内の HoverPrefetchLink（prefetch を false から既定に切り替える）。
export default function Link({ prefetch, onMouseEnter, onTouchStart, onFocus, ...rest }: ComponentProps<typeof NextLink>) {
  const [on, setOn] = useState(false);
  return (
    <NextLink
      {...rest}
      prefetch={prefetch === false ? false : on ? (prefetch ?? null) : false}
      onMouseEnter={(e) => {
        setOn(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setOn(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setOn(true);
        onFocus?.(e);
      }}
    />
  );
}
