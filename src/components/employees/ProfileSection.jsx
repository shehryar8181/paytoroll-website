import FloatChip from "@/components/employees/FloatChip";
import ModuleSection from "@/components/employees/ModuleSection";
import Phone from "@/components/employees/Phone";
import Icon from "@/components/ui/Icon";
import { PROFILE_CAPABILITIES } from "@/content/employees";

const ICONS = ["user", "building", "users", "file", "card", "arrowUp"];

const TABS = ["Personal", "Job", "Family", "Bank"];

const FIELDS = [
  ["Preferred name", "Editable", false],
  ["Contact number", "Editable", false],
  ["Job title", "HR-managed", true],
  ["Reporting line", "HR-managed", true],
];

function ProfileScreen() {
  return (
    <Phone title="My Profile">
      <div className="flex flex-col items-center rounded-[1.25rem] bg-page px-4 pb-4 pt-5">
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[image:var(--grad-brand)] text-lg font-black text-white">
          ES
          <span className="absolute -bottom-0.5 -right-0.5 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-success text-white">
            <Icon name="check" className="h-3 w-3" strokeWidth={3} />
          </span>
        </span>
        <span className="mt-3 h-2.5 w-28 rounded-full bg-ink/15" />
        <span className="mt-1.5 h-2 w-20 rounded-full bg-ink/10" />
      </div>

      <div className="mt-3 flex gap-1 rounded-full bg-page p-1">
        {TABS.map((tab, index) => (
          <span
            key={tab}
            className={`flex-1 rounded-full py-1.5 text-center text-[0.66rem] font-bold ${
              index === 0 ? "bg-ink text-white" : "text-muted"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      <ul className="mt-3 grid gap-1.5">
        {FIELDS.map(([label, status, locked]) => (
          <li key={label} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
            <div className="flex-1">
              <p className="text-[0.62rem] font-bold text-muted">{label}</p>
              <span className="mt-1 block h-2 w-24 rounded-full bg-ink/12" />
            </div>
            <span
              className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.58rem] font-bold ${
                locked ? "bg-primary/10 text-primary" : "bg-secondary/15 text-secondary-dark"
              }`}
            >
              <Icon name={locked ? "lock" : "check"} className="h-2.5 w-2.5" strokeWidth={2.4} />
              {status}
            </span>
          </li>
        ))}
      </ul>

      <span className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-xs font-extrabold text-white">
        <Icon name="arrowUp" className="h-3.5 w-3.5" />
        Request a change
      </span>
    </Phone>
  );
}

export default function ProfileSection() {
  return (
    <ModuleSection
      number={2}
      tone="white"
      reverse
      eyebrow="Personal and employment information"
      title="Keep employee information organized and accessible."
      lead="Employee information changes throughout the working relationship. PaytoRoll’s My Profile experience is designed to bring personal and employment records together."
      items={PROFILE_CAPABILITIES}
      icons={ICONS}
      visual={
        <>
          <ProfileScreen />
          <FloatChip
            icon="lock"
            title="HR-managed field"
            sub="Change requested"
            position="-right-2 top-32"
            parallax={70}
          />
        </>
      }
    />
  );
}
