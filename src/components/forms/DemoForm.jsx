"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { FORM_FIELDS } from "@/content/request-a-demo";

const INITIAL = {
  name: "",
  email: "",
  company: "",
  role: "",
  model: "saas",
  countries: "",
  scale: "",
};

const AUTOCOMPLETE = {
  name: "name",
  email: "email",
  company: "organization",
  role: "organization-title",
};

const REQUIREMENTS = [
  {
    id: "countries",
    label: "Which countries or jurisdictions are in scope?",
    hint: "Tell us the countries relevant to your payroll operations.",
    icon: "globe",
  },
  {
    id: "scale",
    label: "Approximate employees or number of client companies",
    hint: "Provide an approximate employee population or, for a payroll provider, the number of client organizations you manage.",
    icon: "users",
  },
];

const TEXT_FIELD_IDS = [...FORM_FIELDS.personal.map((field) => field.id), ...REQUIREMENTS.map((field) => field.id)];

const MODEL_ICONS = {
  saas: "users",
  managed: "sparkle",
  bureau: "building",
  both: "layers",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BURST = Array.from({ length: 14 }, (_, index) => {
  const angle = (index / 14) * Math.PI * 2;
  const distance = 78 + (index % 3) * 22;
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
    tone: ["bg-primary", "bg-secondary", "bg-violet", "bg-warning"][index % 4],
    size: index % 2 ? "h-2 w-2" : "h-2.5 w-2.5 rounded-[0.2rem]",
  };
});

function isComplete(id, value) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return id === "email" ? EMAIL_PATTERN.test(trimmed) : true;
}

function StatusIcon({ error, valid }) {
  return (
    <span aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
      <span
        className={`grid h-6 w-6 place-items-center rounded-full bg-success text-white transition-all duration-500 ease-[var(--ease-spring)] ${
          valid && !error ? "scale-100 opacity-100" : "scale-0 opacity-0"
        }`}
      >
        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
      <span
        className={`absolute inset-0 grid h-6 w-6 place-items-center rounded-full bg-error text-xs font-black text-white transition-all duration-500 ease-[var(--ease-spring)] ${
          error ? "scale-100 opacity-100" : "scale-0 opacity-0"
        }`}
      >
        !
      </span>
    </span>
  );
}

function shellClass(error) {
  return `relative rounded-2xl border bg-white transition-all duration-300 ease-[var(--ease-out)] ${
    error
      ? "border-error shadow-[0_0_0_4px_rgba(239,68,68,0.12)]"
      : "border-line hover:border-ink/25 focus-within:border-secondary focus-within:shadow-[0_0_0_4px_rgba(30,192,185,0.16)] focus-within:hover:border-secondary"
  }`;
}

function FocusBar() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-4 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-[image:var(--grad-brand)] transition-transform duration-500 ease-[var(--ease-out)] peer-focus:scale-x-100"
    />
  );
}

function ErrorText({ id, error }) {
  if (!error) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex animate-[stage-in_0.4s_var(--ease-out)_both] items-center gap-1.5 px-1 text-xs font-bold text-error">
      {error}
    </p>
  );
}

function FloatingField({ field, value, error, onChange, onBlur }) {
  const valid = isComplete(field.id, value);
  return (
    <div>
      <div className={shellClass(error)}>
        <input
          id={field.id}
          name={field.id}
          type={field.type}
          required
          placeholder=" "
          autoComplete={AUTOCOMPLETE[field.id]}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${field.id}-hint${error ? ` ${field.id}-error` : ""}`}
          className="peer block min-h-[3.75rem] w-full rounded-2xl bg-transparent px-4 pb-2 pr-12 pt-6 text-[0.98rem] font-semibold text-ink outline-none"
        />
        <label
          htmlFor={field.id}
          className={`pointer-events-none absolute left-4 top-1/2 max-w-[calc(100%-4rem)] origin-left -translate-y-1/2 truncate text-[0.95rem] font-bold transition-all duration-300 ease-[var(--ease-out)] peer-focus:top-[1.15rem] peer-focus:scale-[0.78] peer-[:not(:placeholder-shown)]:top-[1.15rem] peer-[:not(:placeholder-shown)]:scale-[0.78] ${
            error ? "text-error" : "text-muted peer-focus:text-secondary-dark"
          }`}
        >
          {field.label}
        </label>
        <FocusBar />
        <StatusIcon error={error} valid={valid} />
      </div>
      <p id={`${field.id}-hint`} className="mt-1.5 px-1 text-xs text-muted">
        {field.hint}
      </p>
      <ErrorText id={`${field.id}-error`} error={error} />
    </div>
  );
}

function QuestionField({ field, number, value, error, onChange, onBlur }) {
  const valid = isComplete(field.id, value);
  return (
    <div className="flex gap-4">
      <span
        aria-hidden
        className={`mono mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[0.68rem] font-semibold transition-colors duration-500 ${
          valid ? "bg-success text-white" : "bg-ink/[0.06] text-muted"
        }`}
      >
        {valid ? <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /> : number}
      </span>
      <div className="min-w-0 flex-1">
        <label htmlFor={field.id} className="block text-[0.98rem] font-extrabold leading-snug text-ink">
          {field.label}
        </label>
        <p id={`${field.id}-hint`} className="mt-1 text-sm leading-relaxed text-muted">
          {field.hint}
        </p>
        <div className={`mt-3 ${shellClass(error)}`}>
          <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            <Icon name={field.icon} className="h-4 w-4" />
          </span>
          <input
            id={field.id}
            name={field.id}
            required
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${field.id}-hint${error ? ` ${field.id}-error` : ""}`}
            className="peer block min-h-[3.25rem] w-full rounded-2xl bg-transparent py-3 pl-11 pr-12 text-[0.98rem] font-semibold text-ink outline-none"
          />
          <FocusBar />
          <StatusIcon error={error} valid={valid} />
        </div>
        <ErrorText id={`${field.id}-error`} error={error} />
      </div>
    </div>
  );
}

function ModelChoice({ value, onChange }) {
  return (
    <fieldset>
      <legend className="flex items-start gap-4 text-[0.98rem] font-extrabold leading-snug text-ink">
        <span
          aria-hidden
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-success text-white"
        >
          <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
        <span className="pt-1">Which PaytoRoll offering would you like to explore?</span>
      </legend>
      <div className="mt-3 sm:pl-12">
        <div className="grid gap-2.5 sm:grid-cols-2">
          {FORM_FIELDS.models.map((option) => {
            const checked = value === option.value;
            return (
              <label
                key={option.value}
                className={`group relative flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-all duration-300 ease-[var(--ease-out)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-secondary ${
                  checked
                    ? "border-primary bg-primary/[0.04] shadow-[0_0_0_4px_rgba(163,26,161,0.1)]"
                    : "border-line bg-white hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[var(--shadow-sm)]"
                }`}
              >
                <input
                  type="radio"
                  name="model"
                  value={option.value}
                  checked={checked}
                  onChange={onChange}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-all duration-500 ease-[var(--ease-spring)] ${
                    checked
                      ? "-rotate-6 scale-105 bg-primary text-white"
                      : "bg-[linear-gradient(135deg,var(--primary-soft),var(--secondary-soft))] text-primary group-hover:-rotate-6"
                  }`}
                >
                  <Icon name={MODEL_ICONS[option.value]} className="h-[1.1rem] w-[1.1rem]" />
                </span>
                <span className="flex-1 text-sm font-extrabold leading-snug text-ink">{option.label}</span>
                <span
                  aria-hidden
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 ${
                    checked ? "border-primary" : "border-line"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full bg-primary transition-transform duration-500 ease-[var(--ease-spring)] ${
                      checked ? "scale-100" : "scale-0"
                    }`}
                  />
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </fieldset>
  );
}

function GroupHeading({ number, title, done, total }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="mono grid h-7 min-w-7 place-items-center rounded-full bg-ink px-2 text-[0.62rem] font-semibold text-white">
        {number}
      </span>
      <h3 className="text-lg font-extrabold text-ink">{title}</h3>
      <span aria-hidden className="h-px flex-1 bg-line" />
      <span aria-hidden className="mono text-[0.68rem] text-muted">
        {done}/{total}
      </span>
    </div>
  );
}

function Success({ values }) {
  const ref = useRef(null);
  const [launched, setLaunched] = useState(false);
  const model = FORM_FIELDS.models.find((option) => option.value === values.model);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(() => setLaunched(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className="surface relative overflow-hidden px-6 py-14 text-center outline-none md:px-12 md:py-20"
    >
      <div aria-hidden className="bg-dots mask-radial pointer-events-none absolute inset-0 opacity-50" />
      <div aria-hidden className="orb left-1/2 top-10 h-56 w-56 -translate-x-1/2 bg-primary/15" />

      <div className="relative mx-auto grid h-24 w-24 place-items-center">
        {BURST.map((dot, index) => (
          <span
            key={index}
            aria-hidden
            className={`absolute left-1/2 top-1/2 -ml-1 -mt-1 rounded-full ${dot.tone} ${dot.size}`}
            style={{
              transform: launched
                ? `translate(${dot.x}px, ${dot.y}px) rotate(${index * 40}deg) scale(1)`
                : "translate(0, 0) scale(0.4)",
              opacity: launched ? 0 : 1,
              transition:
                "transform 1100ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease 550ms",
            }}
          />
        ))}
        <span aria-hidden className="absolute inset-0 animate-[ping_1.4s_cubic-bezier(0,0,0.2,1)_1] rounded-full bg-success/30" />
        <span className="relative grid h-24 w-24 animate-[stage-in_0.6s_var(--ease-spring)_both] place-items-center rounded-full bg-[linear-gradient(140deg,var(--success),var(--secondary))] text-white shadow-[0_24px_60px_-18px_rgba(16,185,129,0.8)]">
          <svg viewBox="0 0 24 24" fill="none" className="h-11 w-11" aria-hidden>
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="24"
              strokeDashoffset="24"
              className="animate-[draw-line_0.6s_var(--ease-out)_0.35s_forwards]"
            />
          </svg>
        </span>
      </div>

      <h3 className="relative mt-8 animate-[stage-in_0.7s_var(--ease-out)_0.3s_both] text-[clamp(1.8rem,3.4vw,2.5rem)] font-black tracking-[-0.03em] text-ink">
        Thank you.
      </h3>
      <p className="relative mx-auto mt-3 max-w-md animate-[stage-in_0.7s_var(--ease-out)_0.42s_both] text-base leading-relaxed text-muted md:text-lg">
        Your enquiry has been recorded for the PaytoRoll team. Someone will
        follow up using the details you provided.
      </p>

      <ul className="relative mx-auto mt-8 flex max-w-lg animate-[stage-in_0.7s_var(--ease-out)_0.55s_both] flex-wrap justify-center gap-2">
        {[
          ["user", values.name],
          ["building", values.company],
          [MODEL_ICONS[values.model], model?.label],
        ].map(([icon, label], index) => (
          <li
            key={index}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-ink shadow-[var(--shadow-sm)]"
          >
            <Icon name={icon} className="h-3.5 w-3.5 text-primary" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProgressPanel({ values, done }) {
  const personalDone = FORM_FIELDS.personal.filter((field) => isComplete(field.id, values[field.id])).length;
  const requirementsDone = 1 + REQUIREMENTS.filter((field) => isComplete(field.id, values[field.id])).length;
  const total = FORM_FIELDS.personal.length + REQUIREMENTS.length + 1;
  const percent = done ? 100 : Math.round(((personalDone + requirementsDone) / total) * 100);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const model = FORM_FIELDS.models.find((option) => option.value === values.model);

  const rows = [
    ...FORM_FIELDS.personal.map((field) => [field.label, isComplete(field.id, values[field.id])]),
    [model?.label, true],
    ...REQUIREMENTS.map((field) => [field.label, isComplete(field.id, values[field.id])]),
  ];

  return (
    <aside aria-hidden className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
      <div className="theme-dark relative overflow-hidden rounded-[1.75rem] p-6 md:p-7">
        <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
        <div className="orb -right-16 -top-16 h-48 w-48 bg-primary/40" />
        <div className="orb -bottom-20 -left-10 h-48 w-48 bg-secondary/25" />

        <div className="relative flex items-center gap-5">
          <span className="relative grid h-16 w-16 shrink-0 place-items-center">
            <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90">
              <circle cx="32" cy="32" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="url(#demo-progress)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - percent / 100)}
                className="transition-[stroke-dashoffset] duration-700 ease-[var(--ease-out)]"
              />
              <defs>
                <linearGradient id="demo-progress" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ef8bed" />
                  <stop offset="1" stopColor="#6fe3dd" />
                </linearGradient>
              </defs>
            </svg>
            <span className="mono text-sm font-semibold text-white">{percent}%</span>
          </span>
          <div>
            <p className="mono text-[0.62rem] uppercase tracking-[0.14em] text-white/50">Your request</p>
            <p className="mt-1 text-lg font-extrabold text-white">
              {done ? "Thank you." : "Request My Demo"}
            </p>
          </div>
        </div>

        <ul className="relative mt-6 grid gap-1.5">
          {rows.map(([label, complete]) => (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-500 ${
                complete ? "bg-white/[0.07]" : "bg-transparent"
              }`}
            >
              <span
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-spring)] ${
                  complete ? "scale-100 bg-secondary text-night" : "scale-90 border border-white/20"
                }`}
              >
                {complete ? <Icon name="check" className="h-3 w-3" strokeWidth={3.2} /> : null}
              </span>
              <span
                className={`truncate text-sm font-bold transition-colors duration-500 ${
                  complete ? "text-white" : "text-white/45"
                }`}
              >
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function DemoForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    function onPick(event) {
      const trigger = event.target instanceof Element ? event.target.closest("[data-demo-model]") : null;
      if (!trigger) return;
      const model = trigger.getAttribute("data-demo-model");
      if (FORM_FIELDS.models.some((option) => option.value === model)) {
        setValues((current) => ({ ...current, model }));
      }
    }
    document.addEventListener("click", onPick);
    return () => {
      document.removeEventListener("click", onPick);
      clearTimeout(timer.current);
    };
  }, []);

  function validate(input) {
    return input.validity.valid ? "" : input.validationMessage;
  }

  function onChange(event) {
    const { name, value } = event.target;
    const input = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: validate(input) }));
    }
  }

  function onBlur(event) {
    const input = event.target;
    if (!input.value) return;
    setErrors((current) => ({ ...current, [input.name]: validate(input) }));
  }

  function onSubmit(event) {
    event.preventDefault();
    if (status !== "idle") return;
    const form = formRef.current;
    const next = {};
    let firstInvalid = null;
    TEXT_FIELD_IDS.forEach((id) => {
      const input = form.elements.namedItem(id);
      const message = validate(input);
      if (message) {
        next[id] = message;
        firstInvalid ??= input;
      }
    });
    setErrors(next);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    setStatus("sending");
    timer.current = setTimeout(() => setStatus("done"), 900);
  }

  const personalDone = FORM_FIELDS.personal.filter((field) => isComplete(field.id, values[field.id])).length;
  const requirementsDone = 1 + REQUIREMENTS.filter((field) => isComplete(field.id, values[field.id])).length;
  const sending = status === "sending";

  return (
    <div data-reveal="up" className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:gap-8">
      {status === "done" ? (
        <Success values={values} />
      ) : (
        <form ref={formRef} noValidate onSubmit={onSubmit} className="surface grid gap-10 p-6 md:p-10">
          <div>
            <GroupHeading number="01" title="Your details" done={personalDone} total={FORM_FIELDS.personal.length} />
            <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
              {FORM_FIELDS.personal.map((field) => (
                <FloatingField
                  key={field.id}
                  field={field}
                  value={values[field.id]}
                  error={errors[field.id]}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              ))}
            </div>
          </div>

          <div>
            <GroupHeading
              number="02"
              title="Your payroll requirements"
              done={requirementsDone}
              total={REQUIREMENTS.length + 1}
            />
            <div className="mt-6 grid gap-8">
              <ModelChoice value={values.model} onChange={onChange} />
              {REQUIREMENTS.map((field, index) => (
                <QuestionField
                  key={field.id}
                  field={field}
                  number={String(index + 2).padStart(2, "0")}
                  value={values[field.id]}
                  error={errors[field.id]}
                  onChange={onChange}
                  onBlur={onBlur}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-dashed border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              className="btn btn-primary min-h-14 w-full px-7 text-base disabled:cursor-wait sm:w-auto"
            >
              <span>Request My Demo</span>
              <span className="btn-arrow" aria-hidden>
                {sending ? (
                  <span className="h-3.5 w-3.5 animate-[spin-slow_0.8s_linear_infinite] rounded-full border-2 border-white/40 border-t-white" />
                ) : (
                  <>
                    <Icon name="arrow" strokeWidth={2.4} />
                    <Icon name="arrow" strokeWidth={2.4} />
                  </>
                )}
              </span>
            </button>
          </div>
        </form>
      )}

      <ProgressPanel values={values} done={status === "done"} />
    </div>
  );
}
