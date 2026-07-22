import SectionHeading from "./SectionHeading";
import { deliverySteps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-gray-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How We Deliver Results That Matter"
          title="A Structured Three-Step Approach to Skill Development"
        />
        <ol className="mx-auto mt-12 max-w-3xl space-y-8">
          {deliverySteps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5">
              {i < deliverySteps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-6 top-14 h-[calc(100%-1rem)] w-px bg-brand/20"
                />
              )}
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
                {i + 1}
              </span>
              <div className="pt-1">
                <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
