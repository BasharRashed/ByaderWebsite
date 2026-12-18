import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpLeft } from "lucide-react";
import { useState } from "react";
import mark from "@/assets/albaydar-wordmark-clean.png";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="atlas-header">
      <Link to="/" aria-label="البيدر">
        <img src={mark} alt="البيدر" />
      </Link>
      <span className="atlas-address">جبل الزيتون، القدس</span>
      <button aria-expanded={open} aria-controls="atlas-nav" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />} القائمة
      </button>
      <nav id="atlas-nav" hidden={!open} aria-label="التنقل الرئيسي" onClick={() => setOpen(false)}>
        <Link to="/" hash="about">
          عن البيدر
        </Link>
        <Link to="/" hash="community">
          جولة المساحات
        </Link>
        <Link to="/workshops">برنامج الورش</Link>
        <Link to="/contact">تواصل معنا</Link>
      </nav>
      <Link className="book-link" to="/workshops">
        احجز ورشة <ArrowUpLeft size={16} />
      </Link>
    </header>
  );
}
