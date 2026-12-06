// warm.mjs がページの HTML から、最初に読む同じサイトのファイルだけを拾うか（外のサイト・ページへのリンクは拾わない）
import assert from "node:assert/strict";
import { assetsOf } from "./warm.mjs";

const page = "https://zz.example/";
const html = `<link rel="stylesheet" href="/_next/static/css/a1.css" data-precedence="next">
<link rel="preload" href="/_next/static/media/f.woff2" as="font" type="font/woff2" crossorigin="">
<link rel="preload" as="image" imageSrcSet="/images/a-480.avif 480w, /images/a-960.avif 960w" href="/images/a.webp">
<link rel="canonical" href="https://zz.example/">
<link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
<script src="/_next/static/chunks/main-1.js" async=""></script>
<script src="https://www.googletagmanager.com/gtag/js?id=G-X"></script>
<a href="/company/">会社概要</a>
<script>v.innerHTML = '<source src="/videos/hero'+m+'.webm">';</script>
<!-- <img src="/images/old.webp"> -->
<picture><source type="image/avif" srcSet="/images/b-640.avif 640w"><img src="/images/b-640.webp?v=3" alt=""></picture>`;
const got = assetsOf(html, page).map((u) => new URL(u).pathname + new URL(u).search).sort();
assert.deepEqual(got, [
  "/_next/static/chunks/main-1.js", "/_next/static/css/a1.css", "/_next/static/media/f.woff2", "/favicon.ico?v=2",
  "/images/a-480.avif", "/images/a-960.avif", "/images/a.webp", "/images/b-640.avif", "/images/b-640.webp?v=3",
].sort());
console.log("warm.mjs の試し: 通過");
