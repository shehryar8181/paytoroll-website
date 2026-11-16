/** Phone mock-up for Employee Self-Service screens. Children render inside the screen. */
export default function Phone({ title, children, className = "" }) {
  return (
    <div className={`relative mx-auto w-[min(18.5rem,82vw)] ${className}`}>
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(50%_50%_at_30%_30%,rgba(163,26,161,0.25),transparent_70%),radial-gradient(50%_50%_at_75%_75%,rgba(30,192,185,0.25),transparent_70%)] [mask-image:radial-gradient(closest-side,#000_55%,transparent)]"
      />
      <div data-tilt="5" className="relative rounded-[2.8rem] border-[10px] border-ink bg-ink shadow-[var(--shadow-lg)]">
        <span className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <div className="theme-light min-h-[32rem] overflow-hidden rounded-[2.1rem] bg-white">
          <div className="flex items-center justify-between px-5 pb-3 pt-9">
            <span className="text-sm font-black text-ink">{title}</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[image:var(--grad-brand)] text-[0.58rem] font-black text-white">
              ES
            </span>
          </div>
          <div className="px-3 pb-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
