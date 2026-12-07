import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SysdevCheck from "@/components/SysdevCheck";
import ToolHero from "@/components/ToolHero";
import { SysdevTools } from "@/components/SysdevHub";
import { PATH } from "@/lib/sysdevCheck";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "システムは作るべき？市販で足りる？5問の診断",
  description:
    "業務システムを作るべきか、市販のツールで足りるかを、5問の「はい・いいえ」で確かめる診断です。業務が自社独自か、打ち直しがあるか、市販のツールを試したかなどから、作る・一部だけ作る・市販で足りる、の目安を示します。無料・登録不要で、答えはどこにも送信しません。",
  path: PATH,
});

export default function SysdevCheckPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "トップ", path: "/" },
          { name: "システム開発", path: "/services/system-development" },
          { name: "作るか市販かの診断", path: PATH },
        ])}
      />
      <ToolHero
        crumb="作るか市販かの診断"
        eyebrow="無料の診断"
        title="作るか、市販で足りるか"
        sub="5問でわかる診断"
        lead="5つの問いに「はい」か「いいえ」で答えると、業務をシステムにするなら作るべきか、市販のツールで足りるかの目安と、次に見るページが出ます。"
        tags={["無料", "登録不要", "その場で結果", "答えは送信しません"]}
      />
      <section className="pb-16 pt-4 md:pb-24">
        <div className="mx-auto max-w-3xl px-5">
          <SysdevCheck />
          <p className="mt-10 text-sm leading-7 text-slate">
            答えはこの画面の中だけで使い、どこにも送信しません。個人情報の入力もありません。
          </p>
        </div>
      </section>
      <SysdevTools from={PATH} />
    </>
  );
}
