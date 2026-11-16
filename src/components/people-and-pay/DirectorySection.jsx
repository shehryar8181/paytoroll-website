import DirectoryMock from "@/components/people-and-pay/DirectoryMock";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { DIRECTORY_ITEMS } from "@/content/people-and-pay";

const ICONS = ["users", "user", "clock", "file"];

export default function DirectorySection() {
  return (
    <Section
      tone="white"
      wide
      eyebrow="People management"
      title="Keep employee records organized in one place."
      aside={
        <p className="text-base leading-relaxed text-muted">
          As an organization grows, employee information needs a structured
          home. The People directory provides a central place to find and review
          employee records across the organization.
        </p>
      }
    >
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div data-reveal="scale">
          <DirectoryMock />
        </div>

        <div>
          <ul className="grid gap-3">
            {DIRECTORY_ITEMS.map((item, index) => (
              <li key={item.title} className="card-soft group flex gap-5 p-5 transition-colors duration-500 hover:bg-white md:p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                  <Icon name={ICONS[index]} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-l-2 border-secondary pl-5 text-[0.95rem] leading-relaxed text-muted">
            The directory provides the starting point for managing the people
            information associated with your organization.
          </p>
        </div>
      </div>
    </Section>
  );
}
