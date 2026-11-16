import ClockButton from "@/components/employees/ClockButton";
import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import Icon from "@/components/ui/Icon";
import { TIME_CAPABILITIES } from "@/content/employees";

const ICONS = ["clock", "calendar", "plus", "settings"];

const WEEK = [
  ["Mon", 8, 0],
  ["Tue", 8, 1],
  ["Wed", 7, 0],
  ["Thu", 8, 2],
  ["Fri", 6, 0],
];

function TimeScreen() {
  return (
    <Phone title="Time">
      <ClockButton />

      <div className="mt-3 rounded-[1.25rem] border border-line p-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-extrabold text-ink">Weekly timesheet</span>
          <span className="flex items-center gap-2 text-[0.56rem] font-bold text-muted">
            <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-secondary" />Regular</span>
            <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Overtime</span>
          </span>
        </div>
        <div className="mt-3 flex h-24 items-end gap-2.5 px-1">
          {WEEK.map(([day, regular, overtime], index) => (
            <div key={day} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="flex w-full origin-bottom animate-[bar-rise_1.2s_var(--ease-out)_both] flex-col justify-end overflow-hidden rounded-md"
                style={{ height: `${(regular + overtime) * 7}px`, animationDelay: `${index * 100}ms` }}
              >
                {overtime ? <span className="bg-primary" style={{ height: `${overtime * 7}px` }} /> : null}
                <span className="flex-1 bg-secondary/70" />
              </div>
              <span className="mono text-[0.55rem] text-muted">{day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2.5 rounded-xl bg-warning/10 px-3 py-2.5">
        <Icon name="plus" className="h-4 w-4 text-[#b7791f]" />
        <span className="flex-1 text-[0.68rem] font-bold text-ink">Missed punch · Wed</span>
        <span className="rounded-full bg-white px-2 py-0.5 text-[0.58rem] font-bold text-[#b7791f]">Correct</span>
      </div>
    </Phone>
  );
}

export default function TimeSection() {
  return (
    <ModuleSection
      number={5}
      tone="tint"
      eyebrow="Working time"
      title="Keep working-time information within reach."
      lead="Employees need a way to review their working time and attendance records. PaytoRoll’s Time and Attendance experience is designed to support everyday attendance activities."
      items={TIME_CAPABILITIES}
      icons={ICONS}
      note="Bring attendance information and working-time records into the employee’s wider workplace experience."
      visual={
        <>
          <TimeScreen />
          <FloatChip
            icon="sparkle"
            title="Try it"
            sub="Tap clock in"
            tone="bg-primary text-white"
            position="-left-2 top-16"
            parallax={40}
          />
        </>
      }
    />
  );
}
