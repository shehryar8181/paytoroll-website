import InView from "@/components/motion/InView";
import ButtonLink from "@/components/ui/ButtonLink";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { SAAS_TEAM_MANAGES } from "@/content/how-it-works";

export default function SaasSection() {
  return (
    <Section
      id="saas"
      wide
      eyebrow="Your team. Your payroll."
      title="Run payroll with your own team."
      lead="For organizations that want direct responsibility over payroll operations, PaytoRoll provides a structured platform for managing people, compensation, payroll processes, approvals and reporting."
      aside={
        <p className="border-l-2 border-secondary pl-5 text-base leading-relaxed text-muted">
          Your organization manages the payroll operation, from preparing employee
          inputs to reviewing payroll results and completing the required
          approvals.
        </p>
      }
    >
      <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <InView threshold={0.25} className="surface overflow-hidden p-2">
          <div className="flex items-center justify-between gap-4 px-5 pb-4 pt-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-white">
                <Icon name="users" />
              </span>
              <h3 className="text-xl font-extrabold text-ink">Your team manages</h3>
            </div>
            <span aria-hidden className="mono rounded-full bg-secondary/15 px-3 py-1 text-[0.62rem] font-semibold text-secondary-dark">
              {SAAS_TEAM_MANAGES.length} areas
            </span>
          </div>
          <ul className="grid gap-1.5 rounded-[1.1rem] bg-page p-2.5">
            {SAAS_TEAM_MANAGES.map((item, index) => (
              <li
                key={item}
                className="group flex items-start gap-3 rounded-xl bg-white px-4 py-3 text-[0.95rem] leading-relaxed text-muted shadow-[var(--shadow-sm)] transition-transform duration-300 hover:translate-x-1"
              >
                <span
                  aria-hidden
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 border-line text-white transition-all duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:border-secondary group-data-[inview=true]/inview:bg-secondary"
                  style={{ transitionDelay: `${250 + index * 130}ms` }}
                >
                  <Icon
                    name="check"
                    className="h-3 w-3 scale-0 transition-transform duration-500 ease-[var(--ease-spring)] group-data-[inview=true]/inview:scale-100"
                    strokeWidth={3.2}
                  />
                </span>
                <span className="transition-colors group-hover:text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </InView>

        <div className="grid gap-5">
          <div className="surface p-7">
            <h3 className="text-lg font-extrabold text-ink">
              Organize responsibility within your team
            </h3>
            <div aria-hidden className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/15 px-3 py-1.5 text-xs font-extrabold text-secondary-dark">
                <Icon name="user" className="h-3.5 w-3.5" />
                Payroll Associates
              </span>
              <Icon name="arrow" className="h-4 w-4 text-muted" />
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-extrabold text-primary">
                <Icon name="shield" className="h-3.5 w-3.5" />
                Payroll Approvers
              </span>
            </div>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
              Assign Payroll Associates to prepare and support processing, and
              Payroll Approvers to review and approve payroll results.
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              Further approval responsibilities are governed by the
              organization’s roles and approval policy.
            </p>
          </div>

          <div className="surface relative overflow-hidden p-7">
            <div aria-hidden className="orb -bottom-20 -right-20 h-56 w-56 bg-primary/15" />
            <div className="relative flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[image:var(--grad-brand)] text-white">
                <Icon name="layers" />
              </span>
              <h3 className="text-lg font-extrabold text-ink">What PaytoRoll provides</h3>
            </div>
            <p className="relative mt-4 text-[0.95rem] leading-relaxed text-muted">
              A connected workspace for people, compensation, payroll
              configuration, pay groups, reporting structures, user permissions
              and operational controls.
            </p>
            <p className="relative mt-3 text-[0.95rem] font-bold leading-relaxed text-ink">
              Your payroll team operates the process. PaytoRoll provides the
              environment in which that work is organized.
            </p>
          </div>
        </div>
      </div>

      <ButtonLink href="/solutions/organizations" variant="ghost" className="mt-10">
        See customer-managed payroll →
      </ButtonLink>
    </Section>
  );
}
