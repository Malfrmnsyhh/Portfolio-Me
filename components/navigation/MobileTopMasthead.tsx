import Link from "next/link";

export function MobileTopMasthead() {
  return (
    <header className="flex h-11 w-full items-center justify-between border-b-[1.5px] border-border-crisp bg-bg-chrome-bar px-5 md:hidden">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
      >
        AKMAL // 2026
      </Link>

      <div aria-hidden="true" className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-red" />
        <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-yellow" />
        <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-green" />
      </div>
    </header>
  );
}
