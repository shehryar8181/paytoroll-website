import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";

const KPIS = [
  {
    name: "Total payroll cost",
    value: "412.8k",
    tone: "var(--primary)",
    path: "M2 30 L18 26 L34 28 L50 20 L66 22 L82 14 L98 10",
    used: ["Dashboard", "Report pack"],
  },
  {
    name: "Average gross pay",
    value: "4,180",
    tone: "var(--secondary)",
    path: "M2 22 L18 24 L34 18 L50 20 L66 16 L82 18 L98 12",
    used: ["Dashboard"],
  },
  {
    name: "Headcount",
    value: "214",
    tone: "var(--violet)",
    path: "M2 28 L18 28 L34 24 L50 24 L66 20 L82 20 L98 16",
    used: ["Report pack"],
  },
];

export default function KpiSection() {
  return (
    <Section
      wide
      eyebrow="Key performance indicators"
      title="Define the indicators used in reporting."
    >
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="space-y-4 text-base leading-relaxed text-muted md:text-lg">
          <p>
            Organizations often need consistent definitions for the indicators
            used in management reporting and dashboards.
          </p>
          <p>
            PaytoRoll provides KPI definitions that can be used by reporting
            dashboards and reporting packs.
          </p>
          <p>
            Maintain the definitions that establish which indicators are available
            to the reporting experience.
          </p>
          <p className="flex items-start gap-3 rounded-2xl border border-dashed border-line p-5 text-[0.95rem] font-semibold text-ink">
            <Icon name="chart" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            This provides a foundation for organizing the measures used across the
            organization’s reporting environment.
          </p>
        </div>

        <div aria-hidden data-draw-trigger className="grid gap-3" data-stagger>
          {KPIS.map((kpi, index) => (
            <div
              key={kpi.name}
              className={`surface group grid grid-cols-[1fr_auto] items-center gap-4 p-5 ${index === 1 ? "lg:ml-10" : ""}`}
              data-lift
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: kpi.tone }} />
                  <p className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">KPI definition</p>
                </div>
                <p className="mt-1 text-base font-extrabold text-ink">{kpi.name}</p>
                <p className="mt-1 text-3xl font-black tracking-tight text-ink">{kpi.value}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {kpi.used.map((use) => (
                    <span key={use} className="mono rounded-full bg-page px-2 py-0.5 text-[0.6rem] text-muted">
                      {use}
                    </span>
                  ))}
                </div>
              </div>
              <svg viewBox="0 0 100 36" className="h-16 w-32 overflow-visible" fill="none">
                <path d={`${kpi.path} L98 36 L2 36 Z`} fill={kpi.tone} opacity="0.08" />
                <path
                  data-draw
                  data-draw-start="top 85%"
                  data-draw-end="center 55%"
                  d={kpi.path}
                  stroke={kpi.tone}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="98" cy={kpi.path.split(" ").pop()} r="3" fill={kpi.tone} className="transition-transform duration-500 group-hover:scale-150 [transform-box:fill-box] [transform-origin:center]" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
