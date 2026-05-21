import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-header backdrop-blur-2xl">
      <div className="mx-auto flex h-16 w-full max-w-[1480px] items-center gap-3 px-4 sm:px-6">
        <a href="#" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl border border-cyan-soft/30 bg-cyan-soft/10 font-display text-lg font-bold text-cyan-soft shadow-glow">
            TT
          </span>
          <span className="hidden font-display text-lg font-semibold tracking-wide text-ink sm:block">
            Tech and Tips
          </span>
        </a>

        <div className="relative ml-auto hidden w-full max-w-md md:block">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            size={18}
          />
          <input
            aria-label="Cari artikel"
            className="h-11 w-full rounded-full border border-line bg-control pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-electric/70 focus:bg-control-strong"
            placeholder="Cari AI tools, tutorial, workflow..."
          />
        </div>

        <button
          aria-label="Notifikasi"
          className="grid size-10 place-items-center rounded-full border border-line bg-control text-ink transition hover:border-electric/60 hover:bg-control-strong md:ml-2"
        >
          <Bell size={18} />
        </button>

        <ThemeToggle />
      </div>
    </header>
  );
}
