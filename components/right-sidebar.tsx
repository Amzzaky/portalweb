import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, BadgeCheck, Flame, Newspaper } from "lucide-react";

type TrendingNews = {
  source: string;
  title: string;
  image: string;
};

type Sponsored = {
  label: string;
  title: string;
  description: string;
  cta: string;
};

type RecommendedTool = {
  name: string;
  label: string;
  icon: LucideIcon;
};

type RightSidebarProps = {
  trendingNews: TrendingNews[];
  topics: string[];
  sponsored: Sponsored;
  recommendedTools: RecommendedTool[];
};

export function RightSidebar({
  recommendedTools,
  sponsored,
  topics,
  trendingNews,
}: RightSidebarProps) {
  return (
    <>
      <section className="rounded-[1.75rem] border border-line bg-panel p-4 backdrop-blur-2xl">
        <h2 className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase text-ink">
          <Newspaper className="text-cyan-soft" size={18} />
          Trending News
        </h2>
        <div className="space-y-4">
          {trendingNews.map((item, index) => (
            <a className="group grid grid-cols-[1fr_72px] gap-3" href="#" key={item.title}>
              <div>
                <p className="text-xs font-semibold uppercase text-muted">
                  {index + 1}. {item.source}
                </p>
                <h3 className="mt-1 text-sm font-bold leading-5 text-ink transition group-hover:text-cyan-soft">
                  {item.title}
                </h3>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-control">
                <Image
                  alt=""
                  className="object-cover transition duration-500 group-hover:scale-110"
                  fill
                  sizes="72px"
                  src={item.image}
                />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-[1.75rem] border border-line bg-panel p-4 backdrop-blur-2xl">
        <h2 className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase text-ink">
          <Flame className="text-cyan-soft" size={18} />
          Topik Populer
        </h2>
        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <a
              className="rounded-full border border-line bg-control px-3 py-2 text-xs font-bold text-ink transition hover:border-electric/60 hover:bg-electric/15 hover:text-cyan-soft"
              href="#"
              key={topic}
            >
              {topic}
            </a>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[1.75rem] border border-electric/30 bg-electric/15 p-5 backdrop-blur-2xl">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-soft to-transparent" />
        <p className="text-xs font-bold uppercase text-cyan-soft">{sponsored.label}</p>
        <h2 className="mt-2 font-display text-xl font-bold text-ink">
          {sponsored.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">{sponsored.description}</p>
        <a
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-background transition hover:-translate-y-0.5"
          href="#"
        >
          {sponsored.cta}
          <ArrowRight size={16} />
        </a>
      </section>

      <section className="rounded-[1.75rem] border border-line bg-panel p-4 backdrop-blur-2xl">
        <h2 className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase text-ink">
          <BadgeCheck className="text-cyan-soft" size={18} />
          Tools Rekomendasi
        </h2>
        <div className="space-y-2">
          {recommendedTools.map((tool) => {
            const Icon = tool.icon;

            return (
              <a
                className="group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 transition hover:border-line hover:bg-control"
                href="#"
                key={tool.name}
              >
                <span className="grid size-9 place-items-center rounded-xl bg-control text-cyan-soft transition group-hover:bg-cyan-soft group-hover:text-background">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-ink">
                    {tool.name}
                  </span>
                  <span className="text-xs text-muted">{tool.label}</span>
                </span>
                <ArrowRight className="text-muted transition group-hover:text-ink" size={16} />
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
