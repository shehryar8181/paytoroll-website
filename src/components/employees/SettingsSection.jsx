import ModuleSection from "@/components/employees/ModuleSection";
import LanguagePhone from "@/components/home/LanguagePhone";
import BulletList from "@/components/ui/BulletList";
import Icon from "@/components/ui/Icon";
import { LANGUAGES, SETTINGS_CAPABILITIES } from "@/content/employees";

const ICONS = ["globe", "sparkle", "lock", "shield"];

export default function SettingsSection() {
  return (
    <ModuleSection
      number={10}
      tone="white"
      reverse
      eyebrow="Personal preferences"
      title="An employee experience that reflects individual preferences."
      lead="The Settings area is designed to let employees manage their own experience."
      items={SETTINGS_CAPABILITIES}
      icons={ICONS}
      visual={<LanguagePhone />}
    >
      <div className="theme-dark mt-3 overflow-hidden rounded-[1.35rem] p-6 md:p-7">
        <div aria-hidden className="orb -right-12 -top-12 h-40 w-40 bg-primary/50" />
        <div className="relative flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[#c45bc2]">
            <Icon name="globe" className="h-5 w-5" />
          </span>
          <h3 className="text-lg font-extrabold">Languages</h3>
        </div>
        <p className="relative mt-4 text-[0.95rem] text-white/70">
          PaytoRoll Employee Self-Service supports:
        </p>
        <div className="relative mt-4">
          <BulletList items={LANGUAGES} />
        </div>
      </div>
    </ModuleSection>
  );
}
