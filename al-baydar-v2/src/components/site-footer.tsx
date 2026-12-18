import wordmark from "@/assets/albaydar-multilingual-wordmark.png";
import { Facebook, Instagram, Linkedin, MessageCircle, Music2, UsersRound } from "lucide-react";

const socialLinks = [
  { label: "إنستغرام", href: "https://www.instagram.com/al.baydr/", icon: Instagram },
  {
    label: "فيسبوك",
    href: "https://www.facebook.com/people/Al-Baydar/61591810820698/",
    icon: Facebook,
  },
  { label: "لينكدإن", href: "https://www.linkedin.com/company/al-baydar", icon: Linkedin },
  { label: "تيك توك", href: "https://www.tiktok.com/@albaydr1", icon: Music2 },
  {
    label: "واتساب",
    href: "https://api.whatsapp.com/send/?phone=972544321251&text&type=phone_number&app_absent=0",
    icon: MessageCircle,
  },
  {
    label: "مجموعة واتساب",
    href: "https://chat.whatsapp.com/IDQWaDgvgoo7E7T11h5wy0",
    icon: UsersRound,
  },
];

export function SiteFooter() {
  return (
    <footer className="atlas-footer">
      <img src={wordmark} alt="البيدر — AlBaydar — אלביידר" />
      <div>
        <a href="mailto:info@baydr.org" dir="ltr">
          info@baydr.org
        </a>
        <p>القدس، جبل الزيتون</p>
      </div>
      <nav aria-label="روابط البيدر الاجتماعية">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            <Icon size={16} />
            {label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
