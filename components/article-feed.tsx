import Image from "next/image";
import type { ReactNode } from "react";
import { Bookmark, MessageCircle, ThumbsUp, TrendingUp } from "lucide-react";

type Article = {
  category: string;
  title: string;
  excerpt: string;
  author: string;
  time: string;
  readTime: string;
  image: string;
  likes: string;
  comments: number;
  saves: number;
  featured?: boolean;
};

type ArticleFeedProps = {
  articles: Article[];
};

export function ArticleFeed({ articles }: ArticleFeedProps) {
  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-[2rem] border border-line bg-panel-strong p-5 shadow-glow backdrop-blur-2xl sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-soft/30 bg-cyan-soft/10 px-3 py-1.5 text-xs font-bold uppercase text-cyan-soft">
              <TrendingUp size={14} />
              Feed Hari Ini
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Ide, tools, dan tren digital yang layak dicoba minggu ini.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Kurasi singkat untuk kreator, founder kecil, dan tim yang ingin
            bergerak cepat tanpa kehilangan kualitas.
          </p>
        </div>
      </section>

      {articles.map((article) => (
        <article
          className="group overflow-hidden rounded-[1.75rem] border border-line bg-panel p-4 shadow-glow backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-electric/55 hover:bg-panel-strong sm:p-5"
          key={article.title}
        >
          <div className="grid gap-5 md:grid-cols-[1fr_270px] md:items-center">
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
                <span className="rounded-full border border-cyan-soft/30 bg-cyan-soft/10 px-3 py-1 text-cyan-soft">
                  {article.category}
                </span>
                <span>{article.author}</span>
                <span aria-hidden="true">/</span>
                <span>{article.time}</span>
                <span aria-hidden="true">/</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="font-display text-2xl font-bold leading-tight text-ink transition group-hover:text-cyan-soft sm:text-3xl">
                <a href="#">{article.title}</a>
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                {article.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted">
                <FeedAction icon={<ThumbsUp size={18} />} label={article.likes} />
                <FeedAction
                  icon={<MessageCircle size={18} />}
                  label={`${article.comments}`}
                />
                <FeedAction icon={<Bookmark size={18} />} label={`${article.saves}`} />
              </div>
            </div>

            <a
              className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-control"
              href="#"
            >
              <Image
                alt=""
                className="object-cover transition duration-500 group-hover:scale-105"
                fill
                sizes="(min-width: 1280px) 270px, (min-width: 768px) 36vw, 100vw"
                src={article.image}
              />
              {article.featured ? (
                <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-background">
                  Pilihan editor
                </span>
              ) : null}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function FeedAction({
  icon,
  label,
}: {
  icon: ReactNode;
  label: string;
}) {
  return (
    <button className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-control px-3 font-semibold text-ink transition hover:border-cyan-soft/50 hover:bg-cyan-soft/10 hover:text-cyan-soft">
      {icon}
      {label}
    </button>
  );
}
