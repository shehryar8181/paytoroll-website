import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import { CANVAS_ELEMENTS, STEP_TYPES } from "@/content/workflows";

const KINDS = [
  { icon: "sparkle", badge: "bg-primary text-white", ring: "ring-primary/50" },
  { icon: "check", badge: "bg-secondary text-white", ring: "ring-secondary/50" },
  { icon: "flow", badge: "bg-violet text-white", ring: "ring-violet/60" },
  { icon: "link", badge: "bg-warning text-white", ring: "ring-warning/50" },
  { icon: "shield", badge: "bg-success text-white", ring: "ring-success/50" },
];

const NODES = [
  { x: 85, y: 190, kind: 0, label: "Trigger", meta: "Request submitted" },
  { x: 255, y: 190, kind: 1, label: "Approval", meta: "Reporting manager" },
  { x: 410, y: 190, kind: 2, shape: "diamond" },
  { x: 585, y: 82, kind: 1, label: "System action", meta: "Route A" },
  { x: 585, y: 298, kind: 1, label: "Approval", meta: "Route B · Department head" },
  { x: 760, y: 190, kind: 3, shape: "dot" },
  { x: 910, y: 190, kind: 4, label: "Completion", meta: "Process complete" },
];

const MAIN = "M85 190 H410";
const UPPER = "M410 190 C480 190 500 82 585 82 C670 82 690 190 760 190 H910";
const LOWER = "M410 190 C480 190 500 298 585 298 C670 298 690 190 760 190";

function CanvasNode({ node }) {
  const kind = KINDS[node.kind];
  if (node.shape === "diamond") {
    return (
      <span className={`grid h-12 w-12 rotate-45 place-items-center rounded-xl bg-night ring-2 ${kind.ring} shadow-[0_0_40px_-6px_rgba(109,63,208,0.8)]`}>
        <Icon name={kind.icon} className="h-5 w-5 -rotate-45 text-[#e8b6e6]" />
      </span>
    );
  }
  if (node.shape === "dot") {
    return (
      <span className={`grid h-9 w-9 place-items-center rounded-full bg-night ring-2 ${kind.ring}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-warning" />
      </span>
    );
  }
  return (
    <div className={`flex w-[8.5rem] items-center gap-2 rounded-xl border border-white/10 bg-[#1d0f2c]/90 p-2 ring-1 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 hover:scale-105 xl:w-[9.5rem] ${kind.ring}`}>
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${kind.badge}`}>
        <Icon name={kind.icon} className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[0.72rem] font-extrabold text-white">{node.label}</p>
        <p className="mono truncate text-[0.56rem] text-white/50">{node.meta}</p>
      </div>
    </div>
  );
}

export default function CanvasSection() {
  return (
    <Section
      tone="dark"
      wide
      eyebrow="Visual workflow configuration"
      title="Define the steps and decisions behind each process."
      lead="PaytoRoll’s workflow canvas is designed to represent a process visually, making it easier to understand how an activity moves from its starting point through decisions and actions to completion."
    >
      <div
        aria-hidden
        data-reveal="clip"
        className="relative mt-14 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-3"
      >
        <div className="flex items-center justify-between gap-4 px-3 pb-3 pt-1">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b81]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
            <span className="mono ml-3 text-[0.66rem] text-white/50">Workflow canvas · Salary change</span>
          </div>
          <span className="mono rounded-full bg-secondary/15 px-3 py-1 text-[0.62rem] text-[#c45bc2]">Published</span>
        </div>

        <div className="bg-dots relative rounded-[1.25rem] bg-night/60 [background-size:18px_18px]">
          <div data-draw-trigger className="relative hidden aspect-[1000/380] lg:block">
            <svg viewBox="0 0 1000 380" className="absolute inset-0 h-full w-full" fill="none">
              <defs>
                <linearGradient id="canvas-flow" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#a31aa1" />
                  <stop offset="55%" stopColor="#7e1480" />
                  <stop offset="100%" stopColor="#a31aa1" />
                </linearGradient>
              </defs>
              {[MAIN, UPPER, LOWER].map((d) => (
                <path key={d} d={d} stroke="rgba(255,255,255,0.12)" strokeWidth="2" strokeDasharray="6 6" />
              ))}
              {[MAIN, UPPER, LOWER].map((d) => (
                <path
                  key={`draw-${d}`}
                  data-draw
                  data-draw-start="top 80%"
                  data-draw-end="center 55%"
                  d={d}
                  stroke="url(#canvas-flow)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
              <g className="motion-reduce:hidden">
                <circle r="5" fill="#fff">
                  <animateMotion dur="5s" repeatCount="indefinite" path={`${MAIN} ${UPPER.replace("M410 190", "")}`} />
                </circle>
                <circle r="5" fill="#c45bc2">
                  <animateMotion dur="5s" begin="2.5s" repeatCount="indefinite" path={`${MAIN} ${LOWER.replace("M410 190", "")} H910`} />
                </circle>
              </g>
            </svg>
            {NODES.map((node, index) => (
              <div
                key={index}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x / 10}%`, top: `${(node.y / 380) * 100}%` }}
              >
                <CanvasNode node={node} />
              </div>
            ))}
          </div>

          <div className="grid justify-items-center gap-3 p-6 lg:hidden">
            {NODES.filter((node) => node.label).map((node, index, list) => (
              <div key={index} className="grid justify-items-center gap-3">
                <CanvasNode node={node} />
                {index < list.length - 1 ? <span className="h-5 w-0.5 bg-white/15" /> : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CANVAS_ELEMENTS.map((item, index) => {
          const kind = KINDS[index];
          return (
            <article key={item.title} className="surface group p-6 md:p-7">
              <div className="flex items-center justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110 ${kind.badge}`}>
                  <Icon name={kind.icon} className="h-5 w-5" />
                </span>
                <span className="mono text-xs text-white/40">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-6 text-lg font-extrabold text-ink">{item.title}</h3>
              <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">{item.body}</p>
            </article>
          );
        })}

        <div className="surface overflow-hidden p-6 md:p-7">
          <div aria-hidden className="orb -right-10 -top-10 h-40 w-40 bg-secondary/20" />
          <h3 className="relative text-lg font-extrabold text-ink">The documented step types include</h3>
          <ul className="relative mt-5 grid grid-cols-2 gap-2">
            {STEP_TYPES.map((type, index) => (
              <li
                key={type}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-sm font-bold text-white/85"
              >
                <Icon name={["check", "file", "sparkle", "settings"][index]} className="h-4 w-4 shrink-0 text-[#c45bc2]" />
                {type}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 max-w-3xl text-[0.95rem] leading-relaxed text-muted">
        The canvas brings these elements into one visual structure rather than
        describing every approval route as a separate manual procedure.
      </p>
    </Section>
  );
}
