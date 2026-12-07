import Photo from "@/components/Photo";
import Link from "@/components/Link";
import { Reveal } from "@/components/motion";
import { services } from "@/lib/services";

// 事業の一覧。写真をカードの背景として全面に敷き、暗くかぶせて白文字を載せる。
// 先頭は全幅、次に2枚ずつ2段、最後に3枚。8事業でも最終行に穴が空かない。

const SPAN = ["lg:col-span-6", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
// スマホは2列の小さいカード（縦に7枚で約2,500pxあった）。先頭だけ全幅
const HEIGHT = ["h-[280px] md:h-[460px]", "h-[190px] md:h-[340px]", "h-[190px] md:h-[340px]", "h-[190px] md:h-[340px]", "h-[190px] md:h-[340px]", "h-[190px] md:h-[300px]", "h-[190px] md:h-[300px]", "h-[190px] md:h-[300px]"];

export default function BusinessShowcase() {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-6">
      {services.map((s, i) => {
        const featured = i === 0;
        return (
          <Reveal
            key={s.slug}
            delay={(i % 3) * 0.08}
            className={`${featured ? "col-span-2" : "col-span-1 md:col-span-2"} ${SPAN[i] ?? "lg:col-span-2"} min-w-0`}
          >
            <Link
              href={`/services/${s.slug}`}
              className={`group relative flex ${HEIGHT[i] ?? "h-[300px]"} w-full flex-col justify-end overflow-hidden rounded-2xl bg-ink`}
            >
              {/*
                写真がある事業は、写真を面として敷き暗くかぶせる。
                合う写真がない事業に不適合な画像を敷くと破綻するため、
                その場合は罫線と活字だけで組む。
              */}
              {s.cardImage ? (
                <>
                  <Photo
                    src={s.cardImage.src}
                    alt={s.cardImage.alt}
                    sizes={`(max-width: 1024px) calc(100vw - 2.5rem), ${featured ? "min(100vw, 1240px)" : i >= 5 ? "33vw" : "50vw"}`}
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90"
                    style={{
                      background:
                        "linear-gradient(to top, rgb(13 20 32 / 0.92) 0%, rgb(13 20 32 / 0.72) 38%, rgb(13 20 32 / 0.38) 70%, rgb(13 20 32 / 0.25) 100%)",
                    }}
                  />
                </>
              ) : (
                <>
                  <span aria-hidden className="grid-field-dark absolute inset-0 opacity-70" />
                  <span
                    aria-hidden
                    className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-80"
                    style={{
                      background:
                        "radial-gradient(ellipse 80% 70% at 78% 12%, rgb(28 63 124 / 0.55), transparent 62%)",
                    }}
                  />
                  <span
                    aria-hidden
                    className="num absolute left-6 top-5 select-none text-[5rem] font-bold leading-none text-white/[0.07] md:left-8 md:top-6 md:text-[7rem]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </>
              )}

              {/* 右上の丸ボタン */}
              <span
                aria-hidden
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/35 md:h-11 md:w-11 text-white transition-all duration-500 group-hover:border-aqua group-hover:bg-aqua group-hover:text-ink md:right-6 md:top-6"
              >
                <svg width="16" height="16" viewBox="0 0 14 14" className="transition-transform duration-500 group-hover:-rotate-45">
                  <path d="M2 7h9M8 3.5L11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>

              <div className={`relative ${featured ? "p-6" : "p-4"} md:p-8`}>
                <h3
                  className={`mt-2 font-black leading-snug text-white ${
                    featured ? "text-2xl md:text-4xl" : "text-[15px] sm:text-xl md:text-2xl"
                  }`}
                >
                  {s.name}
                </h3>
                <p
                  className={`mt-3 max-w-xl leading-7 text-white/75 ${
                    featured ? "text-sm md:text-base" : "hidden text-xs md:block md:text-sm"
                  }`}
                >
                  {featured ? s.lead : s.short}
                </p>
                {s.price && (
                  <p className={`mt-4 rounded-full border border-white/25 px-3 py-1 text-xs font-bold text-white/80 ${featured ? "inline-block" : "hidden md:inline-block"}`}>
                    {s.price.split(" /")[0]}
                  </p>
                )}
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
