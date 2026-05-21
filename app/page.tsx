import { Header } from "@/components/header";
import { ArticleFeed } from "@/components/article-feed";
import { LeftSidebar } from "@/components/left-sidebar";
import { RightSidebar } from "@/components/right-sidebar";
import {
  articles,
  categories,
  recommendedTools,
  socialLinks,
  sponsored,
  topics,
  trendingNews,
} from "@/data/site-content";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Header />
      <div className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-5 px-4 pb-10 pt-5 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,760px)_320px] xl:gap-6">
        <aside className="order-2 lg:order-1">
          <div className="lg:sticky lg:top-24">
            <LeftSidebar categories={categories} socialLinks={socialLinks} />
          </div>
        </aside>

        <section className="order-1 min-w-0 lg:order-2">
          <ArticleFeed articles={articles} />
        </section>

        <aside className="order-3 lg:col-span-2 xl:col-span-1">
          <div className="grid gap-5 md:grid-cols-2 xl:sticky xl:top-24 xl:grid-cols-1">
            <RightSidebar
              recommendedTools={recommendedTools}
              sponsored={sponsored}
              topics={topics}
              trendingNews={trendingNews}
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
