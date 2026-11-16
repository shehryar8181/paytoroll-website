import CalendarViews from "@/components/pay-groups/CalendarViews";
import FeatureGrid from "@/components/pay-groups/FeatureGrid";
import Section from "@/components/ui/Section";
import { CALENDAR_ITEMS } from "@/content/pay-groups";

const ICONS = ["calendar", "plus", "coins", "clock"];

export default function CalendarSection() {
  return (
    <Section
      wide
      eyebrow="Payroll scheduling"
      title="Organize payroll cycles throughout the year."
      aside={
        <p className="text-base leading-relaxed text-muted">
          Payroll operations need a clear view of the periods that need to be
          processed. The pay-group calendar is designed to organize payroll
          cycles across the year, with both calendar and list views.
        </p>
      }
    >
      <div data-reveal="scale" className="mt-14">
        <CalendarViews />
      </div>
      <FeatureGrid
        items={CALENDAR_ITEMS.map((item, index) => ({ ...item, icon: ICONS[index] }))}
        cols="4"
      />
      <p className="mt-8 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        The calendar provides a view of the payroll activity associated with each
        pay group rather than treating every payroll period as an isolated event.
      </p>
    </Section>
  );
}
