import ProductFrame from "@/components/product/ProductFrame";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { SESSION_CONDITIONS, SIGNIN_ITEMS } from "@/content/security";

const ITEM_ICONS = ["user", "building", "lock", "link", "users", "file", "clock"];

const SESSION_THEMES = [
  ["401", "clock", "bg-warning/15 text-[#b7791f]"],
  ["403", "lock", "bg-primary/10 text-primary"],
  ["500", "settings", "bg-violet/10 text-violet"],
];

function SignInMock() {
  return (
    <div aria-hidden>
      <ProductFrame title="Sign in · PaytoRoll">
        <div className="mx-auto max-w-sm py-2">
          <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(140deg,var(--primary),var(--violet))]">
            <span className="h-3.5 w-3.5 rounded-[0.3rem] bg-white" />
          </div>
          <p className="mt-3 text-center text-base font-extrabold text-ink">Welcome back</p>

          <div className="mt-5 grid gap-2.5">
            <div className="rounded-xl border border-line bg-white px-3.5 py-2">
              <p className="mono text-[0.56rem] uppercase tracking-[0.14em] text-muted">Login ID</p>
              <p className="text-sm font-bold text-ink">s.khan@northwind</p>
            </div>
            <div className="rounded-xl border-2 border-secondary bg-white px-3.5 py-2 shadow-[0_0_0_4px_rgba(30,192,185,0.14)]">
              <p className="mono text-[0.56rem] uppercase tracking-[0.14em] text-secondary-dark">Password</p>
              <p className="flex items-center text-sm font-bold tracking-[0.3em] text-ink">
                ••••••••
                <span className="ml-0.5 h-4 w-px animate-pulse bg-ink" />
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-line bg-page px-3.5 py-2.5">
              <span className="flex items-center gap-2 text-xs font-bold text-ink">
                <Icon name="building" className="h-3.5 w-3.5 text-primary" />
                Northwind Holdings
              </span>
              <Icon name="arrow" className="h-3.5 w-3.5 rotate-90 text-muted" />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 font-bold text-ink">
              <span className="grid h-4 w-4 place-items-center rounded bg-primary text-white">
                <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.4} />
              </span>
              Remember me
            </span>
            <span className="font-bold text-primary">SSO</span>
          </div>

          <div className="mt-4 flex justify-center gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <span
                key={index}
                className={`grid h-9 w-8 place-items-center rounded-lg border text-sm font-black ${
                  index < 4 ? "border-line bg-white text-ink" : "border-dashed border-line bg-page"
                }`}
              >
                {index < 4 ? "•" : ""}
              </span>
            ))}
          </div>
          <p className="mono mt-2 text-center text-[0.58rem] uppercase tracking-[0.14em] text-muted">MFA · PIN</p>
        </div>
      </ProductFrame>
    </div>
  );
}

export default function SignInSection() {
  return (
    <Section
      wide
      eyebrow="Account and sign-in settings"
      title="Manage how users access the platform."
      lead="Access control begins at sign-in and continues throughout the user session. PaytoRoll provides system settings for organizing the sign-in experience and associated account policies."
    >
      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SignInMock />
        </div>

        <div>
          <ul data-stagger className="grid gap-3 sm:grid-cols-2">
            {SIGNIN_ITEMS.map((item, index) => (
              <li
                key={item.title}
                className={`surface group p-5 md:p-6 ${index === SIGNIN_ITEMS.length - 1 ? "sm:col-span-2" : ""}`}
                data-lift
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ITEM_ICONS[index]} className="h-[1.1rem] w-[1.1rem]" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>

          <div className="card-soft mt-5 p-6 md:p-7">
            <h3 className="text-lg font-extrabold text-ink">
              Distinct screens for different session and access conditions
            </h3>
            <ul data-stagger className="mt-5 grid gap-3 sm:grid-cols-3">
              {SESSION_CONDITIONS.map((condition, index) => {
                const [code, icon, tone] = SESSION_THEMES[index];
                return (
                  <li
                    key={condition}
                    className="group rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`grid h-9 w-9 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 ${tone}`}>
                        <Icon name={icon} className="h-4 w-4" />
                      </span>
                      <span aria-hidden className="mono text-lg font-semibold text-ink/20 transition-colors group-hover:text-ink/50">
                        {code}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-extrabold text-ink">{condition}</p>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            These areas help organize the sign-in and session experience across the
            PaytoRoll platform.
          </p>
        </div>
      </div>
    </Section>
  );
}
