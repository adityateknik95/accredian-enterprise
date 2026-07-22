import SectionHeading from "./SectionHeading";
import { catFramework } from "@/lib/content";

export default function CatFramework() {
  return (
    <section id="cat" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The CAT Framework"
          title="Our Proven Approach to Learning Excellence"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {catFramework.map((pillar) => (
            <div
              key={pillar.letter}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-8 text-white"
            >
              <span
                aria-hidden
                className="absolute -right-4 -top-8 text-[10rem] font-bold leading-none text-white/10"
              >
                {pillar.letter}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl font-bold">
                {pillar.letter}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-50">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
