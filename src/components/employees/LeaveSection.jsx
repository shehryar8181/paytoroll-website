import FloatChip from "@/components/employees/FloatChip";
import InView from "@/components/motion/InView";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import { LEAVE_CAPABILITIES } from "@/content/employees";

const ICONS = ["chart", "calendar", "users", "sparkle"];

const BALANCES = [
  ["Annual", 14, 0.64, "var(--primary)"],
  ["Sick", 8, 0.8, "var(--secondary)"],
  ["Other", 3, 0.3, "var(--violet)"],
];

const LEAVE_DAYS = [9, 10, 11];
const TEAM_DAYS = [16, 17];
const HOLIDAYS = [23];

function Ring({ value, color }) {
  const circumference = 2 * Math.PI * 16;
  return (
    <svg viewBox="0 0 40 40" className="h-12 w-12 -rotate-90">
      <circle cx="20" cy="20" r="16" fill="none" stroke="var(--page)" strokeWidth="4" />
      <circle
        cx="20"
        cy="20"
        r="16"
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={circumference}
        className="transition-[stroke-dashoffset] delay-300 duration-[1600ms] ease-[var(--ease-out)] [stroke-dashoffset:var(--from)] group-data-[inview=true]/inview:[stroke-dashoffset:var(--to)]"
        style={{ "--from": circumference, "--to": circumference * (1 - value) }}
      />
    </svg>
  );
}

function LeaveScreen() {
  return (
    <Phone title="Leave">
      <InView threshold={0.4} className="grid grid-cols-3 gap-2">
        {BALANCES.map(([label, days, value, color]) => (
          <div key={label} className="flex flex-col items-center rounded-2xl border border-line py-3">
            <div className="relative">
              <Ring value={value} color={color} />
              <span className="absolute inset-0 grid place-items-center text-xs font-black text-ink">{days}</span>
            </div>
            <span className="mt-1.5 text-[0.62rem] font-bold text-muted">{label}</span>
          </div>
        ))}
      </InView>

      <div className="mt-3 rounded-[1.25rem] border border-line p-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-extrabold text-ink">Team calendar</span>
          <span className="mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">This month</span>
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }, (_, index) => index + 1).map((day) => {
            const tone = LEAVE_DAYS.includes(day)
              ? "bg-primary text-white"
              : TEAM_DAYS.includes(day)
                ? "bg-secondary/20 text-secondary-dark"
                : HOLIDAYS.includes(day)
                  ? "bg-warning/20 text-[#b7791f]"
                  : "bg-page text-muted";
            return (
              <span key={day} className={`mono grid aspect-square place-items-center rounded-md text-[0.56rem] font-semibold ${tone}`}>
                {day}
              </span>
            );
          })}
        </div>
        <div className="mt-2 flex flex-wrap gap-2 px-1 text-[0.56rem] font-bold text-muted">
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-primary" />You</span>
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-secondary" />Team</span>
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-warning" />Public holiday</span>
        </div>
      </div>

      <span className="mt-3 flex items-center justify-center rounded-xl bg-primary py-2.5 text-xs font-extrabold text-white">
        Request leave
      </span>
    </Phone>
  );
}

export default function LeaveSection() {
  return (
    <ModuleSection
      number={4}
      reverse
      eyebrow="Time off"
      title="Make leave information easier to manage."
      lead="Employees need to understand their available leave and keep track of requests. The Leave area is designed to bring leave balances, requests and calendar information together."
      items={LEAVE_CAPABILITIES}
      icons={ICONS}
      note="Keep leave information and requests accessible through the employee experience."
      visual={
        <>
          <LeaveScreen />
          <FloatChip
            icon="check"
            title="Leave approved"
            sub="3 days"
            tone="bg-success/15 text-success"
            position="-right-4 top-20"
            parallax={60}
          />
        </>
      }
    />
  );
}
