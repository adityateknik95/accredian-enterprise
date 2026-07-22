import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { clients } from "@/lib/content";

export default function ClientsMarquee() {
  // the list is doubled so the CSS loop is seamless
  const row = [...clients, ...clients];

  return (
    <section id="clients" className="bg-gray-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Proven Partnerships"
          title="Successful Collaborations With the Industry's Best"
        />
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-16 pr-16">
          {row.map((client, i) => (
            <Image
              key={`${client.name}-${i}`}
              src={client.logo}
              alt={`${client.name} logo`}
              width={120}
              height={48}
              className="h-10 w-auto object-contain grayscale transition-all hover:grayscale-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
