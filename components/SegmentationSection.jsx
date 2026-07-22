import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { segments } from "@/lib/content";

export default function SegmentationSection() {
  return (
    <section id="segmentation" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tailored Course Segmentation"
          title="Custom-fit Courses for Every Professional Focus"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {segments.map((segment) => (
            <div
              key={segment.title}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <Image
                  src={segment.image}
                  alt={segment.title}
                  width={400}
                  height={260}
                  className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-ink">{segment.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {segment.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
