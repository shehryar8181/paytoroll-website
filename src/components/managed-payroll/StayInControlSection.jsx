import InView from "@/components/motion/InView";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CONTROL_ITEMS } from "@/content/managed-payroll";

const ICONS = ["file", "check", "card", "coins", "building"];

export default function StayInControlSection() {
  return (
    <Section tone="dark" wide>
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Customer approval and responsibility</p>
          <h2 className="section-title mt-5">Outsource processing, not your authority.</h2>
          <p className="section-lead">
            Engaging PaytoRoll Managed Services does not remove your
            organization’s responsibilities as the employer or transfer your
            approval authority to the processing team. The operating arrangement
            separates processing responsibilities from customer decisions.
          </p>

          <div aria-hidden className="relative mt-12 hidden h-56 lg:block">
            <div className="absolute left-10 top-1/2 h-44 w-44 -translate-y-1/2 animate-[spin-slow_30s_linear_infinite] rounded-full border border-dashed border-white/15" />
            <div className="absolute left-[4.5rem] top-1/2 h-28 w-28 -translate-y-1/2 orb bg-primary/25" />
            <span className="absolute left-[5.5rem] top-1/2 grid h-20 w-20 -translate-y-1/2 place-items-center rounded-[1.6rem] bg-[image:var(--grad-brand)] text-white shadow-[0_20px_50px_-15px_rgba(163,26,161,0.8)]">
              <Icon name="shield" className="h-9 w-9" strokeWidth={1.6} />
            </span>
            <span className="glass absolute left-56 top-8 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#341b4d]">
              Processing · PaytoRoll
            </span>
            <span className="absolute bottom-8 left-60 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-white">
              Authority · You
            </span>
          </div>
        </div>

        <div>
          <InView as="ul" threshold={0.2} className="grid gap-3">
            {CONTROL_ITEMS.map((item, index) => (
              <li key={item.title} className="surface group flex gap-4 p-5 md:p-6" data-lift>
                <span className="mono hidden pt-1 text-xs text-white/35 sm:block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-white/80 transition-all duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold leading-snug text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
                <span
                  aria-hidden
                  className="relative mt-1 h-5 w-9 shrink-0 rounded-full bg-white/10 transition-colors duration-500 group-data-[inview=true]/inview:bg-primary"
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <span
                    className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:translate-x-4"
                    style={{ transitionDelay: `${300 + index * 150}ms` }}
                  />
                </span>
              </li>
            ))}
          </InView>

          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-[0.95rem] font-semibold text-white">
            <Icon name="layers" className="mt-0.5 h-5 w-5 shrink-0 text-[#6fe3dd]" />
            PaytoRoll’s role is to provide the payroll platform and the agreed
            processing service.
          </p>
        </div>
      </div>
    </Section>
  );
}
