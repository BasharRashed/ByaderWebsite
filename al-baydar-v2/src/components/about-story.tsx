import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, Scan, Play } from "lucide-react";
import craft from "@/assets/about-craft.jpg";
import gathering from "@/assets/about-community.jpg";
import guidance from "@/assets/about-guidance.jpg";
import house from "@/assets/about-building.webp";
import film from "@/assets/albaydar-about.mp4";
import webm from "@/assets/albaydar-about.webm";
import poster from "@/assets/albaydar-about-poster.jpg";

const photographs = [
  { src: craft, label: "الحِرفة", alt: "شباب يعملون على الحرف اليدوية في البيدر" },
  { src: gathering, label: "المجتمع", alt: "لقاء مجتمعي في البيدر" },
  { src: guidance, label: "التعلّم", alt: "جلسة تعليم وتوجيه" },
  { src: house, label: "البيت", alt: "واجهة بيت البيدر الحجري في القدس" },
];

export function AboutStory() {
  const [index, setIndex] = useState(0);
  const [showFilm, setShowFilm] = useState(false);
  const current = photographs[index]!;
  return (
    <>
      <section className="contact-sheet" aria-label="ألبوم البيدر">
        <div className="sheet-frame">
          <figure className="lead-photo">
            <img key={current.src} src={current.src} alt={current.alt} fetchPriority="high" />
            <figcaption aria-live="polite">
              {current.label}
              <span dir="ltr">
                {index + 1} / {photographs.length}
              </span>
            </figcaption>
          </figure>
          <div className="cover-note">
            <img src="/logo.png" alt="" className="cover-symbol" />
            <div>
              <h1>
                بيتٌ <br />
                للمعرفة <br />
                والحِرفة
              </h1>
              <p>مساحة بتتعلّم فيها، تلتقي، وتعمل أثر.</p>
            </div>
            <a href="#community">
              <Scan /> ادخل إلى جولة المساحات <ArrowUpLeft />
            </a>
          </div>
        </div>
        <div className="photo-picker" aria-label="اختيار صورة">
          {photographs.map((photo, i) => (
            <button key={photo.src} aria-pressed={index === i} onClick={() => setIndex(i)}>
              <img src={photo.src} alt="" />
              <span>{photo.label}</span>
            </button>
          ))}
        </div>
      </section>
      <section id="about" className="story-index">
        <div>
          <h2>عن البيدر</h2>
          <p>
            في القدس، نفتح مساحة ترافق الشباب والشابات من الفكرة إلى الفعل، ومن العزلة إلى الانتماء.
          </p>
        </div>
        <div className="story-pages">
          <details open>
            <summary>ماذا يجمعنا؟</summary>
            <p>
              في البيدر تلتقي المعرفة بالتجربة والاحتواء. نلتقي لنتعلّم من بعضنا ونمنح الأفكار وقتاً
              ومساحة لتكبر.
            </p>
          </details>
          <details>
            <summary>ماذا نقدّم؟</summary>
            <p>
              ورش عمل وتدريب، جلسات إرشاد وتوجيه، مساحات عمل مشتركة، دعم مشاريع شبابية وفعاليات
              مجتمعية.
            </p>
            <Link to="/workshops">اكتشف برنامج الورش ←</Link>
          </details>
          <button
            className="film-switch"
            aria-expanded={showFilm}
            onClick={() => setShowFilm(!showFilm)}
          >
            <Play size={18} />
            {showFilm ? "إغلاق الفيلم" : "شاهد فيلم البيدر"}
          </button>
          {showFilm && (
            <video controls autoPlay playsInline poster={poster} aria-label="فيلم البيدر">
              <source src={webm} type="video/webm" />
              <source src={film} type="video/mp4" />
            </video>
          )}
        </div>
      </section>
    </>
  );
}
