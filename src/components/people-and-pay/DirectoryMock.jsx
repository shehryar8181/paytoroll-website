"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";

const PEOPLE = [
  { name: "Amira Rahman", role: "Payroll Analyst", unit: "Finance", status: "Active", tone: "bg-primary" },
  { name: "Daniel Okafor", role: "Warehouse Lead", unit: "Operations", status: "Active", tone: "bg-violet", doc: "Visa · 21 days" },
  { name: "Sofia Duarte", role: "HR Partner", unit: "People", status: "Draft", tone: "bg-secondary" },
  { name: "Kiran Mehta", role: "Engineer", unit: "Technology", status: "Active", tone: "bg-warning" },
  { name: "Jonas Lindqvist", role: "Sales Manager", unit: "Commercial", status: "Draft", tone: "bg-ink" },
];

const FILTERS = ["All", "Active", "Draft"];

export default function DirectoryMock() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const term = query.trim().toLowerCase();
  const rows = PEOPLE.filter(
    (person) =>
      (filter === "All" || person.status === filter) &&
      (!term || `${person.name} ${person.role} ${person.unit}`.toLowerCase().includes(term)),
  );

  return (
    <div data-no-reveal className="shot-frame p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-page px-3.5 py-2 focus-within:border-primary">
          <Icon name="users" className="h-4 w-4 shrink-0 text-muted" />
          <span className="sr-only">Search the example directory</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search people…"
            className="w-full min-w-0 bg-transparent text-sm font-bold text-ink outline-none placeholder:text-muted/60"
          />
        </label>
        <div className="flex gap-1 rounded-full border border-line bg-page p-1">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-3 py-1.5 text-[0.72rem] font-extrabold transition-all duration-300 ${
                filter === item ? "bg-ink text-white" : "text-muted hover:text-ink"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mono mt-4 grid grid-cols-[1.6fr_1fr_auto] gap-3 px-3 text-[0.56rem] uppercase tracking-[0.12em] text-muted">
        <span>Employee</span>
        <span className="hidden sm:block">Unit</span>
        <span>Status</span>
      </div>
      <ul className="mt-2 grid min-h-[17rem] content-start gap-1.5">
        {rows.map((person, index) => (
          <li
            key={`${filter}-${term}-${person.name}`}
            className="group/row grid animate-[stage-in_400ms_var(--ease-out)_both] grid-cols-[1.6fr_1fr_auto] items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-sm)]"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[0.6rem] font-black text-white ${person.tone}`}>
                {person.name.split(" ").map((part) => part[0]).join("")}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.8rem] font-extrabold text-ink">{person.name}</p>
                <p className="truncate text-[0.66rem] text-muted">{person.role}</p>
              </div>
            </div>
            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-[0.72rem] font-bold text-muted">{person.unit}</p>
              {person.doc ? (
                <p className="mono flex items-center gap-1 text-[0.58rem] text-[#b7791f]">
                  <Icon name="file" className="h-3 w-3" />
                  {person.doc}
                </p>
              ) : null}
            </div>
            <span
              className={`mono rounded-full px-2 py-0.5 text-[0.58rem] font-semibold ${
                person.status === "Draft" ? "bg-violet/10 text-violet" : "bg-success/15 text-success"
              }`}
            >
              {person.status}
            </span>
          </li>
        ))}
        {rows.length === 0 ? (
          <li className="rounded-xl border border-dashed border-line px-3 py-6 text-center text-[0.75rem] font-bold text-muted">
            No matching employees
          </li>
        ) : null}
      </ul>
    </div>
  );
}
