"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

const LANGS = [
  { code: "EN", label: "English", dir: "ltr" },
  { code: "AR", label: "العربية", dir: "rtl" },
  { code: "TH", label: "ไทย", dir: "ltr" },
];

/** Phone mock-up with a language switcher that flips the layout direction for Arabic. */
export default function LanguagePhone() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const lang = LANGS[index];

  useEffect(() => {
    if (!auto) return undefined;
    const timer = setInterval(() => setIndex((value) => (value + 1) % LANGS.length), 3200);
    return () => clearInterval(timer);
  }, [auto]);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="relative mx-auto w-[min(19rem,80%)] md:w-[28.5vw] lg:w-[20.5vw]">
        <div className="relative rounded-[2.8rem] border-[10px] border-ink bg-ink shadow-[var(--shadow-lg)]">
          <span className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
          <div dir={lang.dir} className="overflow-hidden rounded-[2.1rem] bg-white">
            <div className="flex items-center justify-between px-5 pb-3 pt-9">
              <span className="text-sm font-black text-ink">ESS</span>
              <span className="mono rounded-full bg-page px-2 py-0.5 text-[0.62rem] text-muted">{lang.code}</span>
            </div>
            <ImagePlaceholder label="Employee Self-Service home screen" ratio="9 / 15" className="mx-3 mb-3 !rounded-[1.4rem]" />
          </div>
        </div>
      </div>

      <div data-parallax="50" className="absolute left-0 top-16 hidden sm:block">
        <div className="glass w-48 animate-[float-y_7s_ease-in-out_infinite] rounded-2xl p-4">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
            <Icon name="card" className="h-4 w-4" />
          </span>
          <p className="mt-3 text-sm font-extrabold text-ink">Net pay</p>
          <p className="text-xs text-muted">Latest payslip ready</p>
          <div className="mt-3 flex h-8 items-end gap-1">
            {[40, 65, 50, 80, 70, 95].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-sm bg-primary/20 last:bg-primary"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div data-parallax="90" className="absolute bottom-24 right-0 hidden sm:block">
        <div className="glass flex w-52 animate-[float-y_8s_ease-in-out_infinite_reverse] items-center gap-3 rounded-2xl p-3.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-warning/15 text-[#b7791f]">
            <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink">Approvals</p>
            <p className="text-xs text-muted">Items waiting on you</p>
          </div>
        </div>
      </div>

      <div data-parallax="30" className="absolute right-6 top-6 hidden md:block">
        <div className="glass flex animate-[float-y_6s_ease-in-out_infinite] items-center gap-2 rounded-full px-3.5 py-2">
          <Icon name="calendar" className="h-4 w-4 text-secondary-dark" />
          <span className="text-xs font-bold text-ink">Next payday</span>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <div role="radiogroup" aria-label="Interface language" className="glass relative flex rounded-full p-1">
          <span
            aria-hidden
            className="absolute bottom-1 top-1 rounded-full bg-ink transition-all duration-500 ease-[var(--ease-spring)]"
            style={{ left: `calc(${index} * (100% - 0.5rem) / 3 + 0.25rem)`, width: "calc((100% - 0.5rem) / 3)" }}
          />
          {LANGS.map((item, itemIndex) => (
            <button
              key={item.code}
              type="button"
              role="radio"
              aria-checked={itemIndex === index}
              onClick={() => {
                setAuto(false);
                setIndex(itemIndex);
              }}
              className={`relative z-10 w-24 rounded-full py-2 text-sm font-bold transition-colors duration-300 ${
                itemIndex === index ? "text-white" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
