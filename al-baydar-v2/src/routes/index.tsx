import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

import { SpacesTour } from "@/components/spaces-tour";
import { AboutStory } from "@/components/about-story";
import { workshopsQueryOptions } from "@/lib/workshops.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "البيدر — مجتمع يتعلّم معاً" },
      {
        name: "description",
        content: "اكتشف ورش البيدر ومساحات المجتمع واحجز مكانك من دون إنشاء حساب.",
      },
      { property: "og:title", content: "البيدر — مجتمع يتعلّم معاً" },
      {
        property: "og:description",
        content: "ورش حيّة ومساحات تجمع المبدعين والهواة حول المعرفة والحرفة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data: workshops = [], isPending, isError } = useQuery(workshopsQueryOptions());
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main>
        <AboutStory />
        <SpacesTour />
        <section id="workshops" className="program-teaser">
          <h2>برنامج الورش</h2>
          <p>
            {workshops[0]?.title ??
              (isPending
                ? "جارٍ تحميل الورش…"
                : isError
                  ? "تعذّر تحميل البرنامج."
                  : "لا توجد ورش مفتوحة للحجز حالياً.")}
          </p>
          <Link to="/workshops">تصفّح البرنامج ←</Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
