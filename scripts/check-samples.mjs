// 制作見本が見られるかを確かめる。見られなければ終了コード 1（Actions が失敗として知らせる）。
//
//   node check-samples.mjs --files out                                   配信の前: 書き出しに /samples/ が無く、旧URLの転送がそろっているか
//   node check-samples.mjs --base https://example.jp --page /cases/      配信の後と毎日: 旧URLが新しい置き場へ 301 で行くか・
//                                                                         見本が開けるか・CSP が無いか・元のページから7件へのリンクがあるか
//
// 2026-12-04 に見本をこのサイトの /samples/ から別の置き場（SAMPLES_SITE）へ移した。見本は noindex なので、
// サイトの中に置くと「noindex で除外」が Search Console に並ぶ（運用者「noindex で見えなくなるのが一番だめ」）。
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const NAMES = ["artmake", "india-recruit", "luxury-guide", "kaitori", "seikotsuin", "realestate-satei", "yakiniku"];
export const SAMPLES_SITE = "https://ss-site-samples.pages.dev";
const REDIRECT_RULE = `/samples/* ${SAMPLES_SITE}/:splat 301`;
const UA = { "User-Agent": "samples-check" };

function arg(name) {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : undefined;
}

// 1件の見本の応答を判定する（理由の一覧。空なら見られる）
export function judgeSample(status, headers, body) {
  const out = [];
  if (status !== 200) out.push(`応答が ${status}`);
  if (headers.get("content-security-policy")) out.push("CSP が付いている（見本のスクリプト・書体が止まる）");
  if (status === 200 && !body.includes("noindex")) out.push("見本のページではない（noindex が無い。別のページが返っている）");
  return out;
}

// 旧URL /samples/<名前>/ の応答を判定する（新しい置き場の同じ場所へ 301 で行くこと）
export function judgeOldUrl(name, status, location) {
  const want = `${SAMPLES_SITE}/${name}/`;
  const out = [];
  if (status !== 301) out.push(`応答が ${status}（301 ではない）`);
  if (location !== want) out.push(`転送先が ${location || "無し"}（${want} ではない）`);
  return out;
}

// 元のページから見本へのリンクが無い名前
export function missingLinks(body) {
  return NAMES.filter((n) => !body.includes(`${SAMPLES_SITE}/${n}/`));
}

// _redirects に旧URLの転送の行があるか（空白の数は問わない）
export function hasRedirectRule(text) {
  return text.split("\n").some((l) => l.trim().split(/\s+/).join(" ") === REDIRECT_RULE);
}

async function get(url, redirect = "follow") {
  // 配信の直後は反映に少し時間がかかるので、数回試す。旧URLは配信の直後しばらく前の 200 が返る端があり
  // （2026-12-04 の初回の配信で7件中2件）、301 になるまで長めに待つ
  const manual = redirect === "manual";
  let last;
  for (let i = 1; i <= (manual ? 12 : 5); i++) {
    try {
      const res = await fetch(url, { headers: UA, redirect });
      last = { status: res.status, headers: res.headers, body: await res.text() };
      if (manual ? res.status === 301 : res.ok) return last;
    } catch (e) {
      last = { status: String(e && e.message), headers: new Headers(), body: "" };
    }
    await new Promise((r) => setTimeout(r, 6000));
  }
  return last;
}

async function main() {
  const fails = [];
  const dir = arg("--files");
  if (dir) {
    if (existsSync(join(dir, "samples"))) fails.push(`${dir}/samples がある（見本はサイトの中に置かない）`);
    const red = join(dir, "_redirects");
    if (!existsSync(red) || !hasRedirectRule(readFileSync(red, "utf8"))) fails.push(`${red} に「${REDIRECT_RULE}」が無い`);
  } else {
    const base = arg("--base");
    const page = arg("--page");
    if (!base || !page) throw new Error("--files か、--base と --page を渡してください");
    for (const n of NAMES) {
      const old = await get(`${base}/samples/${n}/`, "manual");
      const why = judgeOldUrl(n, old.status, old.headers.get("location"));
      const r = await get(`${SAMPLES_SITE}/${n}/`);
      why.push(...judgeSample(r.status, r.headers, r.body));
      console.log(`${why.length ? "NG" : "OK"}  /samples/${n}/ → ${SAMPLES_SITE}/${n}/${why.length ? "（" + why.join("・") + "）" : ""}`);
      if (why.length) fails.push(`${n}: ${why.join("・")}`);
    }
    const p = await get(base + page);
    const miss = p.status === 200 ? missingLinks(p.body) : NAMES;
    console.log(`${miss.length ? "NG" : "OK"}  ${page} から見本へのリンク${miss.length ? `（無い: ${miss.join("・")}）` : ""}`);
    if (miss.length) fails.push(`${page} から見本へのリンクが無い: ${miss.join("・")}`);
  }
  if (fails.length) {
    console.error(`制作見本が見られません（${fails.length}件）:\n  ` + fails.join("\n  "));
    process.exit(1);
  }
  console.log("SAMPLES_OK=yes");
}

// 試し（check-samples.test.mjs）は判定の関数だけを読む
if (!process.env.CHECK_SAMPLES_NO_MAIN) await main();
