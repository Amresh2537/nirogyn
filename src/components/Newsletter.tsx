"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(3);

  const FAQS = [
    {
      q: "What is Nirogyn and what will I find here?",
      a: "Nirogyn is a science-backed wellness education platform built specifically for India. You will find deeply researched articles across five pillars — EAT, SLEEP, MOVE, MIND, and REPRODUCE — written for Indian bodies, Indian diets, and Indian lives. No generic advice. No content borrowed from other countries. Just honest, sourced wellness science that actually applies to you.",
    },
    {
      q: "Is Nirogyn a supplement brand or a content platform?",
      a: "Nirogyn is a content and education platform first. We publish science-backed wellness content across our five pillars. Nirogyn Healthcare Pvt. Ltd. also builds wellness brands — Isochia, Captain Gummies, PowerShilla, and Pretty Energy — each with their own dedicated website. On Nirogyn.com, you will find education. Where our products are genuinely relevant, we mention them. We never write content just to sell something.",
    },
    {
      q: "Why does Nirogyn focus so much on gut health?",
      a: "Because the science does. The gut microbiome governs digestion, immunity, mood, sleep quality, hormonal health, and cognitive function. It is not one health topic — it is the thread running through almost every health topic. And India has a specific, urgent gut health crisis: a generation that grew up eating fibre-rich traditional food has shifted to processed, low-fibre diets in 30 years. The consequences are only now becoming visible. Nirogyn covers this because no one else in India is covering it with the depth it deserves.",
    },
    {
      q: "Are the articles on Nirogyn medically accurate?",
      a: "Every article on Nirogyn is grounded in peer-reviewed research with named sources. We do not publish claims we cannot defend, and we do not write generic advice without a biological mechanism behind it. Our content is reviewed for accuracy before publication. That said, Nirogyn content is educational — it is not a substitute for personalised medical advice. Always consult a qualified healthcare professional for your specific health needs.",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        throw new Error("Subscribe failed");
      }

      setSubmitted(true);
      setEmail("");
      setMessage("✓ You\'re subscribed! Welcome to Nirogyn.");
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-16 lg:py-20" id="newsletter">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-[rgba(26,60,30,0.12)] bg-white p-6 shadow-[0_16px_40px_rgba(26,60,30,0.08)] sm:p-8 lg:p-10">
          <div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-[var(--forest)] sm:text-[2.35rem]">
              Stay Informed.<br />
              <em className="not-italic text-[var(--sage)]">Stay Healthy.</em>
            </h2>

            <p className="mt-4 text-sm leading-6 text-[var(--text-muted)] sm:text-base">
              Get expert health tips, new articles, and exclusive offers —
              no spam, unsubscribe anytime.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-[var(--forest-mid)] sm:text-[0.95rem]">
              <li className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />Weekly expert-curated health insights</li>
              <li className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />New articles from our editorial team</li>
              <li className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />Exclusive offers from our wellness brands</li>
              <li className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />No spam · Cancel anytime</li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="rounded-full border border-[rgba(26,60,30,0.16)] bg-[rgba(126,200,90,0.15)] px-3 py-1 text-xs font-semibold text-[var(--forest)]">🔬 Science-backed</span>
              <span className="rounded-full border border-[rgba(26,60,30,0.16)] bg-[rgba(126,200,90,0.15)] px-3 py-1 text-xs font-semibold text-[var(--forest)]">🇮🇳 Built for India</span>
              <span className="rounded-full border border-[rgba(26,60,30,0.16)] bg-[rgba(126,200,90,0.15)] px-3 py-1 text-xs font-semibold text-[var(--forest)]">🔒 100% Free</span>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[rgba(26,60,30,0.12)] bg-[rgba(249,245,238,0.7)] p-3.5 sm:p-4">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(126,200,90,0.2)]" aria-hidden="true">👥</span>
              <div className="text-xl font-bold text-[var(--forest)] sm:text-2xl">
                <span className="count-up" data-target="10000">0</span>+
              </div>
              <div className="text-xs leading-5 text-[var(--text-muted)] sm:text-sm">
                <strong>Subscribers</strong>
                already reading Nirogyn
              </div>
            </div>

            <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit} noValidate>
              <input
                className="h-11 w-full rounded-full border border-[rgba(26,60,30,0.2)] bg-white px-4 text-sm text-[var(--forest)] outline-none transition focus:border-[var(--sage)]"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
              <button className="h-11 rounded-full bg-[var(--forest)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--forest-mid)] disabled:opacity-65" type="submit" disabled={submitting}>
                {submitting ? "Subscribing…" : "Subscribe for Free →"}
              </button>
            </form>

            <p
              className={`mt-2 text-sm ${submitted ? "text-emerald-700" : "text-[var(--text-muted)]"}`}
              aria-live="polite"
            >
              {message}
            </p>

            <p className="mt-3 text-xs leading-5 text-[var(--text-muted)] sm:text-sm">
              🔒 We respect your privacy. No spam, ever. Unsubscribe with one click.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-[rgba(26,60,30,0.12)] bg-white p-5 shadow-[0_16px_40px_rgba(26,60,30,0.08)] sm:p-6 lg:p-7">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-lg font-bold text-[var(--forest)]">FAQs</div>
            <a href="/faq" className="text-sm font-semibold text-[var(--sage)] hover:text-[var(--forest)]">See all FAQs →</a>
          </div>
          <div className="space-y-2.5">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div className="overflow-hidden rounded-2xl border border-[rgba(26,60,30,0.12)] bg-[rgba(249,245,238,0.7)]" key={faq.q}>
                  <button
                    className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--forest)]"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-start gap-2.5">
                      <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(126,200,90,0.25)] text-[11px] text-[var(--forest-mid)]" aria-hidden="true">?</span>
                      <span>{faq.q}</span>
                    </span>
                    <span className="text-base text-[var(--forest-mid)]">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen ? (
                    <div className="px-4 pb-4">
                      <p className="text-sm leading-6 text-[var(--text-muted)]">{faq.a}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[rgba(26,60,30,0.12)] bg-[rgba(126,200,90,0.12)] p-3 text-sm text-[var(--forest-mid)]">
            <span aria-hidden="true">🛡</span>
            <p>Your health &amp; privacy are our priority. We&apos;ll never share your information.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
