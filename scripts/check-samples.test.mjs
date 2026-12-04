// check-samples.mjs の判定が、見られない見本を見逃さず、見られる見本を止めないかを確かめる。
//   node check-samples.test.mjs
process.env.CHECK_SAMPLES_NO_MAIN = "1";
const { judgeSample, judgeOldUrl, missingLinks, hasRedirectRule, NAMES, SAMPLES_SITE } = await import("./check-samples.mjs");

let fails = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fails++;
  console.log(`${ok ? "OK" : "NG"}  ${name}${ok ? "" : `（得た ${JSON.stringify(got)} / 期待 ${JSON.stringify(want)}）`}`);
};
const page = '<meta name="robots" content="noindex,nofollow"><p>見本';
const h = (o = {}) => new Headers(o);
check("見られる見本は通す", judgeSample(200, h(), page), []);
check("404 は止める", judgeSample(404, h(), "").length > 0, true);
check("CSP が付いていたら止める", judgeSample(200, h({ "Content-Security-Policy": "default-src 'self'" }), page).length, 1);
check("別のページ（トップへの転送など）が返ったら止める", judgeSample(200, h(), "<title>トップ</title>").length, 1);
check("旧URLが新しい置き場の同じ場所へ 301 なら通す", judgeOldUrl("kaitori", 301, `${SAMPLES_SITE}/kaitori/`), []);
check("旧URLが 200（見本がサイトに残っている）なら止める", judgeOldUrl("kaitori", 200, null).length, 2);
check("旧URLが別の場所へ行ったら止める", judgeOldUrl("kaitori", 301, `${SAMPLES_SITE}/`).length, 1);
check("旧URLが 302 なら止める", judgeOldUrl("kaitori", 302, `${SAMPLES_SITE}/kaitori/`).length, 1);
const all = NAMES.map((n) => `<a href="${SAMPLES_SITE}/${n}/">`).join("");
check("7件のリンクがそろっていれば通す", missingLinks(all), []);
check("リンクが1件欠けたら、その名前を出す", missingLinks(all.replace(`${SAMPLES_SITE}/kaitori/`, "/x/")), ["kaitori"]);
check("旧URL（/samples/）へのリンクは数えない", missingLinks(NAMES.map((n) => `/samples/${n}/`).join(" ")), NAMES);
check("転送の行があれば通す", hasRedirectRule(`# x\n/samples/*        ${SAMPLES_SITE}/:splat   301\n`), true);
check("転送の行が無ければ止める", hasRedirectRule("/samples/* /services 301\n"), false);
check("行の頭が # なら数えない", hasRedirectRule(`# /samples/* ${SAMPLES_SITE}/:splat 301\n`), false);
process.exit(fails ? 1 : 0);
