// 配信の直後に、トップのページとそこで読む CSS・JS・画像を1回ずつ読み、配信の拠点のキャッシュに載せる。
// 配信のたびに版の番号（?v=）が変わり、新しい番号のファイルは最初の1回だけキャッシュに無く遅い
// （2026-12-07、配信の直後の PageSpeed で LCP 3.9秒、その後は 1.7秒）。載せられるのは Actions の実行環境に近い拠点だけ。
// 読めないファイルがあれば終了コード 1（ページが参照しているのに無いファイルは、それ自体が直すべき不具合）。
//
//   node warm.mjs --base https://corp.7senses.co.jp [--page /]
import { pathToFileURL } from "node:url";

const UA = {
  "User-Agent": "Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36 cache-warm",
  "Accept-Encoding": "br, gzip",
};

function args(name) {
  const out = [];
  process.argv.forEach((a, i) => { if (a === name && process.argv[i + 1]) out.push(process.argv[i + 1]); });
  return out;
}

// ページが最初に読む同じサイトのファイル（stylesheet・script・preload・img・source・icon）の URL の一覧
export function assetsOf(html, pageUrl) {
  const origin = new URL(pageUrl).origin;
  const urls = new Set();
  const add = (v) => {
    try {
      const u = new URL(v.trim().split(/\s+/)[0], pageUrl);
      if (u.origin === origin && u.href !== pageUrl) urls.add(u.href);
    } catch { /* 読めない値は飛ばす */ }
  };
  // script の中身と注釈は除く（JS が組み立てる '<source src="…'+m+'.webm">' のような文字列を拾わない）
  html = html.replace(/<!--[\s\S]*?-->/g, "").replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1</script>");
  for (const tag of html.match(/<(link|script|img|source)\b[^>]*>/gi) || []) {
    if (/^<link/i.test(tag) && !/rel="(stylesheet|preload|modulepreload|icon|apple-touch-icon)"/i.test(tag)) continue;
    for (const [, attr, val] of tag.matchAll(/\b(href|src|srcset|imagesrcset)="([^"]+)"/gi)) {
      if (/srcset/i.test(attr)) val.split(",").forEach(add);
      else add(val);
    }
  }
  return [...urls];
}

// 配信の直後は、新しい版のファイルがまだ届いていない拠点があり 404 を返す（2026-12-07、3ファイルが約6秒の読み直しの間 404・
// 数分後には 200）。読み直しの間を広げて合計約1分待つ。それでも無いファイルは本当に無いものとして失敗にする
const WAITS_MS = [3000, 6000, 12000, 18000, 24000];

async function get(url, accept) {
  for (let i = 0; i <= WAITS_MS.length; i++) {
    const last = i === WAITS_MS.length;
    try {
      const res = await fetch(url, { headers: { ...UA, Accept: accept } });
      await res.arrayBuffer();
      if (res.ok) return { ok: true, cache: res.headers.get("cf-cache-status") || "-" };
      if (last) return { ok: false, why: String(res.status) };
    } catch (e) {
      if (last) return { ok: false, why: e.message };
    }
    await new Promise((r) => setTimeout(r, WAITS_MS[i]));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = args("--base")[0];
  if (!base) { console.error("--base が要ります"); process.exit(1); }
  const pages = args("--page").length ? args("--page") : ["/"];
  const bad = [];
  let n = 0, ok = 0;
  for (const p of pages) {
    const pageUrl = new URL(p, base).href;
    const res = await fetch(pageUrl, { headers: { ...UA, Accept: "text/html" } });
    const html = await res.text();
    if (!res.ok) { bad.push(`${p} ${res.status}`); continue; }
    for (const u of assetsOf(html, pageUrl)) {
      const accept = /\.(webp|avif|png|jpe?g|svg|ico)(\?|$)/i.test(u) ? "image/avif,image/webp,image/*,*/*" : "*/*";
      const r = await get(u, accept);
      n++;
      if (r.ok) ok++;
      else bad.push(`${new URL(u).pathname} ${r.why}`);
    }
  }
  console.log(`キャッシュに載せたファイル: ${ok}/${n}`);
  if (bad.length) { console.log("読めないページ・ファイル:\n" + bad.join("\n")); process.exitCode = 1; }
}
