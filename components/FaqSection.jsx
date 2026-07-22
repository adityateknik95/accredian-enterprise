"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { faqCategories } from "@/lib/content";

function FaqItem({ question, answer, open, onToggle }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-medium text-ink">{question}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-brand transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <p className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-600">
          {answer}
        </p>
      )}
    </div>
  );
}

export default function FaqSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [openItem, setOpenItem] = useState(0);

  const activeCategory = faqCategories[activeTab];

  return (
    <section id="faqs" className="py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Frequently Asked Questions" />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {faqCategories.map((category, i) => (
            <button
              key={category.label}
              type="button"
              onClick={() => {
                setActiveTab(i);
                setOpenItem(0);
              }}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                i === activeTab
                  ? "bg-brand text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {activeCategory.items.map((item, i) => (
            <FaqItem
              key={item.question}
              {...item}
              open={openItem === i}
              onToggle={() => setOpenItem(openItem === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
