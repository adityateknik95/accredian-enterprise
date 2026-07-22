import SectionHeading from "./SectionHeading";
import { domains } from "@/lib/content";

export default function DomainsSection() {
  return (
    <section id="domains" className="bg-gray-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Domain Expertise"
          title="Specialized Programs Designed to Fuel Innovation"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {domains.map((domain, i) => (
            <div
              key={domain.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-brand/30 hover:shadow-md"
            >
              <span className="text-xs font-semibold text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-semibold text-ink">{domain.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {domain.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
