import craft from "@/assets/about-craft.jpg";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WorkshopCard } from "@/components/workshop-card";
import { workshopsQueryOptions } from "@/lib/workshops.functions";

export const Route = createFileRoute("/workshops/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(workshopsQueryOptions()),
  head: () => ({
    meta: [
      { title: "ورش العمل — البيدر" },
      { name: "description", content: "تصفّح جميع ورش البيدر القادمة واختر اللقاء المناسب لك." },
      { property: "og:title", content: "ورش العمل — البيدر" },
      {
        property: "og:description",
        content: "ورش حيّة في القهوة والخط والتصوير داخل مجتمع البيدر.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkshopsPage,
});

function WorkshopsPage() {
  const { data: workshops } = useSuspenseQuery(workshopsQueryOptions());
  return (
    <>
      <SiteHeader />
      <main className="program-sheet">
        <div className="program-cover">
          <img src={craft} alt="حرف يدوية في البيدر" />
          <div>
            <h1>دفتر الورش</h1>
            <p>لقاءات عملية يقودها أصحاب حِرف وخبرات من مجتمعنا.</p>
          </div>
        </div>
        <h2>البرنامج القادم</h2>
        {workshops.length ? (
          workshops.map((workshop) => <WorkshopCard key={workshop.slug} workshop={workshop} />)
        ) : (
          <div className="empty-program">
            <p>لا توجد ورش مفتوحة للحجز حالياً.</p>
            <a href="https://www.instagram.com/al.baydr/">تابع إعلانات الورش على إنستغرام ↖</a>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
