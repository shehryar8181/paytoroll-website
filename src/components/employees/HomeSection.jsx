import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import { HOME_ITEMS } from "@/content/employees";

const WEEK = [
  ["M", 80],
  ["T", 95],
  ["W", 70],
  ["T", 100],
  ["F", 40],
];

const TREND = [40, 55, 48, 62, 58, 74];

function HomeScreen() {
  return (
    <Phone title="Home">
      <div className="space-y-2.5">
        <p className="flex items-center gap-2 px-1 text-lg font-black leading-tight text-ink">
          Good morning
          <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
        </p>

        <div className="relative overflow-hidden rounded-[1.25rem] bg-[image:var(--grad-brand)] p-4 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-white/70">Net pay</p>
              <p className="mt-1 text-xl font-black tracking-[-0.02em]">•••• ••</p>
            </div>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[0.62rem] font-bold">Next payday · 28th</span>
          </div>
          <div className="mt-3 flex h-8 items-end gap-1">
            {TREND.map((height, index) => (
              <span
                key={index}
                className="flex-1 origin-bottom animate-[bar-rise_1.1s_var(--ease-out)_both] rounded-sm bg-white/35 last:bg-white"
                style={{ height: `${height}%`, animationDelay: `${index * 90}ms` }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-2xl border border-line p-3">
            <Icon name="calendar" className="h-4 w-4 text-secondary-dark" />
            <p className="mt-2 text-lg font-black text-ink">14</p>
            <p className="text-[0.62rem] font-bold text-muted">Leave days</p>
          </div>
          <div className="rounded-2xl bg-ink p-3 text-white">
            <Icon name="clock" className="h-4 w-4 text-[#6fe3dd]" />
            <p className="mt-2 text-sm font-black">Clock in</p>
            <p className="text-[0.62rem] font-bold text-white/60">Tap to start</p>
          </div>
        </div>

        <div className="rounded-2xl border border-line p-3">
          <p className="mono text-[0.58rem] uppercase tracking-[0.14em] text-muted">This week</p>
          <div className="mt-2 flex h-12 items-end gap-2">
            {WEEK.map(([day, height], index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-1">
                <span
                  className="w-full origin-bottom animate-[bar-rise_1.1s_var(--ease-out)_both] rounded-md bg-secondary/70"
                  style={{ height: `${height * 0.32}px`, animationDelay: `${300 + index * 90}ms` }}
                />
                <span className="mono text-[0.55rem] text-muted">{day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl bg-page p-3">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-warning/15 text-[#b7791f]">
            <Icon name="sparkle" className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-extrabold text-ink">Announcements</p>
            <p className="truncate text-[0.62rem] text-muted">Team celebrations this week</p>
          </div>
          <span className="mono rounded-full bg-primary px-1.5 text-[0.6rem] font-bold text-white">2</span>
        </div>
      </div>
    </Phone>
  );
}

export default function HomeSection() {
  return (
    <ModuleSection
      number={1}
      eyebrow="Personal employee dashboard"
      title="Start with what matters to each employee."
      lead="The Employee Home screen is designed to give each person a personal overview of their pay, attendance, leave and activity."
      visual={
        <>
          <HomeScreen />
          <FloatChip
            icon="user"
            title="Profile completion"
            sub="Almost there"
            position="-left-2 top-24"
            tone="bg-violet text-white"
          />
          <FloatChip
            icon="check"
            title="Waiting on you"
            sub="Items for attention"
            tone="bg-warning/15 text-[#b7791f]"
            position="-right-2 bottom-20"
            parallax={80}
            reverse
          />
        </>
      }
    >
      <div className="surface mt-10 p-6 md:p-7">
        <h3 className="text-lg font-extrabold text-ink">A personal overview</h3>
        <p className="mono mt-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-primary">
          Employees can see:
        </p>
        <div className="mt-5">
          <BulletList items={HOME_ITEMS} columns={2} />
        </div>
        <p className="mt-6 border-t border-line pt-5 text-[0.95rem] leading-relaxed text-muted">
          Instead of navigating through separate areas to understand what needs
          attention, employees have a central starting point for their everyday
          information.
        </p>
      </div>
    </ModuleSection>
  );
}
