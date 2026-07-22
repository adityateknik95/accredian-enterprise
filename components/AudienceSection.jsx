import { Award, Code, Rocket, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { audiences } from "@/lib/content";

const icons = { Code, Users, Rocket, Award };

export default function AudienceSection() {
  return (
    <section id="audience" className="bg-gray-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who Should Join?"
          title="Strategic Skill Enhancement"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience) => {
            const Icon = icons[audience.icon];
            return (
              <div
                key={audience.title}
                className="rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-brand">
                  <Icon size={26} />
                </div>
                <h3 className="mt-4 font-semibold text-ink">
                  {audience.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {audience.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
