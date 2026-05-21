import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Plus, Rss } from "lucide-react";

type Category = {
  name: string;
  count: number;
  icon: LucideIcon;
};

type SocialLink = {
  label: string;
  href: string;
};

type LeftSidebarProps = {
  categories: Category[];
  socialLinks: SocialLink[];
};

export function LeftSidebar({ categories, socialLinks }: LeftSidebarProps) {
  return (
    <div className="space-y-5">
      <section className="rounded-[1.75rem] border border-line bg-panel p-5 shadow-glow backdrop-blur-2xl">
        <div className="flex items-center gap-4 lg:block">
          <div className="grid size-20 shrink-0 place-items-center rounded-2xl border border-cyan-soft/30 bg-ink text-3xl font-black text-background shadow-glow lg:mx-auto lg:size-24">
            TT
          </div>
          <div className="lg:mt-6 lg:text-center">
            <h1 className="font-display text-2xl font-bold text-ink">
              Tech and Tips
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              Tips teknologi, AI tools, dan workflow digital buat kreator yang
              ingin kerja lebih tajam.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-line bg-control p-3 text-center">
          <div>
            <p className="font-display text-lg font-bold text-ink">2.5K</p>
            <p className="text-[11px] uppercase text-muted">Pengikut</p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-ink">156</p>
            <p className="text-[11px] uppercase text-muted">Artikel</p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-ink">8</p>
            <p className="text-[11px] uppercase text-muted">Topik</p>
          </div>
        </div>

        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-electric px-4 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#95adff]">
          <Plus size={18} />
          Ikuti Channel
        </button>

        <div className="mt-5 flex flex-wrap gap-2">
          {socialLinks.map((link) => (
            <a
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-control px-3 py-2 text-xs font-semibold text-ink transition hover:border-cyan-soft/50 hover:text-cyan-soft"
              href={link.href}
              key={link.label}
            >
              {link.label}
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-[1.75rem] border border-line bg-panel p-4 backdrop-blur-2xl">
        <div className="mb-3 flex items-center justify-between px-1">
          <h2 className="font-display text-sm font-bold uppercase text-ink">
            Kategori
          </h2>
          <Rss className="text-cyan-soft" size={18} />
        </div>
        <div className="space-y-2">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <a
                className="group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 transition hover:border-line hover:bg-control"
                href="#"
                key={category.name}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-control text-cyan-soft transition group-hover:bg-cyan-soft group-hover:text-background">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {category.name}
                  </span>
                  <span className="text-xs text-muted">
                    {category.count} posting
                  </span>
                </span>
                <Plus className="text-muted transition group-hover:text-ink" size={17} />
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
