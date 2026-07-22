import Image from "next/image";
import { Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/lib/content";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-gray-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials from Our Partners"
          title="What Our Clients Are Saying"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.company}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm"
            >
              <Quote size={28} className="text-brand/30" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-700">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-gray-100 pt-5">
                <Image
                  src={testimonial.logo}
                  alt={`${testimonial.company} logo`}
                  width={90}
                  height={32}
                  className="h-7 w-auto object-contain"
                />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
