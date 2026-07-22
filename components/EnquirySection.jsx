"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  company: "",
  teamSize: "",
  message: "",
};

export default function EnquirySection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-ink placeholder:text-gray-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <section id="enquire" className="bg-gradient-to-br from-brand to-brand-dark py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="text-white">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            Want to Learn More About Our Training Solutions?
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Get expert guidance for your team&apos;s success! Share a few
            details and our advisors will get back to you within one business
            day.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-blue-50">
            <li className="flex items-center gap-2">
              <CheckCircle2 size={18} /> Free skill gap consultation
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={18} /> Program roadmap tailored to your goals
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={18} /> No commitment required
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          {status === "success" ? (
            <div className="flex flex-col items-center py-12 text-center">
              <CheckCircle2 size={48} className="text-green-500" />
              <h3 className="mt-4 text-xl font-semibold text-ink">
                Thank you for reaching out!
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Our team will contact you shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-medium text-brand hover:underline"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-semibold text-ink">
                Speak with our Advisor
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name*"
                  required
                  className={inputClass}
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Work email*"
                  required
                  className={inputClass}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Company*"
                  required
                  className={inputClass}
                />
                <select
                  name="teamSize"
                  value={form.teamSize}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Team size*</option>
                  <option value="1-10">1–10</option>
                  <option value="11-50">11–50</option>
                  <option value="51-200">51–200</option>
                  <option value="200+">200+</option>
                </select>
              </div>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What would you like to train your team on?"
                rows={4}
                className={inputClass}
              />

              {status === "error" && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
              >
                {status === "sending" && (
                  <Loader2 size={18} className="animate-spin" />
                )}
                {status === "sending" ? "Sending..." : "Enquire Now"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
