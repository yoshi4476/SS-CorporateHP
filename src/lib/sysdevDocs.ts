// 相談の前に使う2つの書式（構成の見直し案 3段目の軽い入口）。ページ（/tools/sysdev-sheet・/tools/sysdev-estimate）が正本で、
// PDF は scripts/make-sysdev-docs.py がそのページを印刷して作る（中身を2か所に持たない）。
// 書くのは一般に確かめる項目だけ。当社の金額・期間・約束は書かない。

export const SHEET_PDF = "/docs/sysdev-youken-sheet.pdf";
export const ESTIMATE_PDF = "/docs/sysdev-mitsumori-kakunin.pdf";

/** 要件の整理シートの欄。hint は書き方の例（空欄の下に小さく出す） */
export const SHEET_ITEMS: { title: string; hint: string; lines: number }[] = [
  { title: "システムにしたい業務", hint: "例: 受注の入力から出荷の指示まで／毎月の売上の集計", lines: 2 },
  { title: "今のやり方", hint: "使っているツール・Excel・紙・FAX。どこからどこへ転記しているか", lines: 3 },
  { title: "困っていること", hint: "時間がかかる・ミスが出る・担当者しか分からない、など。起きた場面も書くと伝わります", lines: 3 },
  { title: "関わる人", hint: "入力する人・見る人・承認する人。それぞれの人数と、使う場所（事務所・現場・外出先）", lines: 2 },
  { title: "扱うデータ", hint: "顧客・商品・注文など。1か月あたりのおおよその件数", lines: 2 },
  { title: "つなぎたい先", hint: "会計ソフト・今のシステム・取引先とのやりとり・予約サイトなど", lines: 2 },
  { title: "必ず要るもの／あればよいもの", hint: "最初から要るものと、後からでよいものを分けて書きます", lines: 3 },
  { title: "試した市販のツール", hint: "試したツールと、合わなかった理由", lines: 2 },
  { title: "いつまでに・予算の考え", hint: "使い始めたい時期。予算が決まっていれば、その幅", lines: 2 },
];

/** 見積もりを比べるときの確認表。SysdevTools の説明文の「12の項目」とそろえる */
export const ESTIMATE_ITEMS: { title: string; check: string }[] = [
  { title: "見積もりの範囲", check: "要件定義・設計・開発・テスト・稼働後の保守のうち、どこまでが入っているか" },
  { title: "機能の一覧", check: "何を作るかが、機能や画面の一覧で分かるか" },
  { title: "画面・帳票の数", check: "見積もりの前提になっている画面と帳票の数が書いてあるか" },
  { title: "つなぐ先", check: "会計ソフトや今のシステムとの連携が、費用に入っているか" },
  { title: "データの移行", check: "今のExcelやシステムのデータを移す作業が入っているか" },
  { title: "保守の範囲と費用", check: "不具合の修正・小さな改修・問い合わせのどこまでが保守に入るか。月額か都度か" },
  { title: "追加の費用が出る条件", check: "仕様を変えたとき・機能を足したときの費用の決め方が書いてあるか" },
  { title: "作ったものの権利", check: "ソースコードや設計書を受け取れるか。権利はどちらに残るか" },
  { title: "毎月かかる費用", check: "サーバー・クラウド・外部サービス・AIの利用料を、誰がいくら払うか" },
  { title: "途中で確かめられるか", check: "完成の前に、動くものを触って確かめる場があるか" },
  { title: "担当する人", check: "相談した人が作るのか。作る人・稼働後に対応する人は誰か" },
  { title: "作らない提案", check: "市販のツールで足りる部分について、作らない提案があったか" },
];
