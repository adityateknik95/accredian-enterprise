import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-brand-light to-white pt-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-16 sm:px-6 lg:flex-row lg:gap-16 lg:py-24 lg:px-8">
        <div className="max-w-xl text-center lg:text-left">
          <h1 className="text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
            Next-Gen Expertise For Your{" "}
            <span className="text-brand">Enterprise</span>
          </h1>
          <p className="mt-5 text-lg text-gray-600">{hero.subtitle}</p>

          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
            {hero.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-gray-700"
              >
                <CheckCircle2 size={18} className="text-brand" />
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#enquire"
            className="mt-8 inline-block rounded-lg bg-brand px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
          >
            Enquire Now
          </a>
        </div>

        <div className="relative w-full max-w-xl">
          <Image
            src={hero.image}
            alt="Professionals collaborating in a corporate training session"
            width={640}
            height={480}
            className="h-auto w-full"
            priority
          />
        </div>
      </div>
    </section>
  );
}
