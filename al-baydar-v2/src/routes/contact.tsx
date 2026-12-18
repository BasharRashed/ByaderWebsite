import house from "@/assets/about-building.webp";

import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import locationMark from "@/assets/H-01-Locaiton.jpg";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — البيدر" },
      {
        name: "description",
        content: "تواصل مع مجتمع البيدر في القدس عبر الهاتف أو البريد الإلكتروني أو إنستغرام.",
      },
      { property: "og:title", content: "تواصل معنا — البيدر" },
      {
        property: "og:description",
        content: "البيدر في جبل الزيتون، القدس — يسعدنا أن نرافقكم ونسمع منكم.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const contactItems = [
  {
    image: locationMark,
    label: "الموقع",
    value: "القدس — جبل الزيتون",
    href: "https://www.google.com/maps/search/?api=1&query=Mount+of+Olives+Jerusalem",
  },
  { icon: Phone, label: "الهاتف", value: "054-432-1251", href: "tel:+972544321251" },
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "info@baydr.org",
    href: "mailto:info@baydr.org",
  },
];

function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="visit-sheet">
        <div className="visit-title">
          <h1>زوروا البيدر</h1>
          <p>جبل الزيتون، القدس</p>
        </div>
        <figure>
          <img src={house} alt="مدخل بيت البيدر" />
        </figure>
        <address>
          {contactItems.map((item) => (
            <a key={item.label} href={item.href}>
              <span className="inline-flex items-center gap-2">
                {item.image && <img src={item.image} alt="" width="24" height="24" />}
                {item.label}
              </span>
              <b dir="auto">{item.value}</b>
              <span aria-hidden="true">↖</span>
            </a>
          ))}
        </address>
      </main>
      <SiteFooter />
    </>
  );
}
