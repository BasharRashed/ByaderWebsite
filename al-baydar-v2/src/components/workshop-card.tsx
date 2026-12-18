import { Link } from "@tanstack/react-router";
import type { Workshop } from "@/lib/workshops";
import { formatWorkshopDate, formatWorkshopTime } from "@/lib/workshop-schedule";

export function WorkshopCard({ workshop }: { workshop: Workshop }) {
  return (
    <Link to="/workshops/$slug" params={{ slug: workshop.slug }} className="program-row">
      <time>
        {formatWorkshopDate(workshop.day)}
        <small>{formatWorkshopTime(workshop.time)}</small>
      </time>
      <img src={workshop.image} alt="" loading="lazy" />
      <div>
        <small>{workshop.category}</small>
        <h3>{workshop.title}</h3>
        <p>{workshop.excerpt}</p>
      </div>
      <span>{workshop.isFull ? "مكتملة الحجوزات" : workshop.remaining + " مقاعد متبقية"} ←</span>
    </Link>
  );
}
