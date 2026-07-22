"use client";

import SectionHeading from "./SectionHeading";
import useCountUp from "@/hooks/useCountUp";
import { stats } from "@/lib/content";

function StatCard({ value, suffix, label }) {
  const { ref, value: count } = useCountUp(value);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md"
    >
      <p className="text-4xl font-bold text-brand sm:text-5xl">
        {count}
        {suffix}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-gray-600">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Track Record"
          title="The Numbers Behind Our Success"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
