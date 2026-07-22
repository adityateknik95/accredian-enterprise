import {
  Briefcase,
  CalendarClock,
  GraduationCap,
  Headset,
  LineChart,
  Puzzle,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { edgePoints } from "@/lib/content";

const icons = {
  GraduationCap,
  Puzzle,
  Briefcase,
  CalendarClock,
  LineChart,
  Headset,
};

export default function EdgeSection() {
  return (
    <section id="edge" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Accredian Edge"
          title="Key Aspects of Our Strategic Training"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {edgePoints.map((point) => {
            const Icon = icons[point.icon];
            return (
              <div
                key={point.title}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon size={24} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
