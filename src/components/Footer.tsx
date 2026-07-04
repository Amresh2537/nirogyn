"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";

// Data
const READ_ITEMS = [
  { label: "EAT", href: "/blog" },
  { label: "SLEEP", href: "/blog" },
  { label: "MOVE", href: "/blog" },
  { label: "MIND", href: "/blog" },
  { label: "REPRODUCE", href: "/blog" },
] as const;

const SCIENCE_ITEMS = [
  { label: "Research Library", href: "/science/research-library" },
  { label: "The Evidence Base", href: "/science/evidence-base" },
  { label: "Under The Microscope", href: "/science/under-microscope" },
  { label: "Biomarker Lexicon", href: "/science/biomarker-lexicon" },
] as const;

const COMPANY_ITEMS = [
  { label: "About Us", href: "/about" },
  { label: "Our Brands", href: "/brands" },
  { label: "Write for Us", href: "/write" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
] as const;

const FOOTER_GROUPS = [
  { key: "read",    title: "Read",    items: READ_ITEMS },
  { key: "science", title: "Science", items: SCIENCE_ITEMS },
  { key: "company", title: "Company", items: COMPANY_ITEMS },
] as const;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      if (!res.ok) throw new Error("Subscribe failed");
      setMessage("Subscribed successfully!");
      setEmail("");
    } catch {
      setMessage("Unable to subscribe right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer style={{ width: "100%", background: "#000", color: "#fff" }}>
      <div style={{ padding: isDesktop ? "28px 56px 0" : "40px 24px 24px" }}>
        {isDesktop ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", columnGap: 56 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <h2 style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-0.02em", margin: 0 }}>Stay Informed</h2>
                <p style={{ margin: "14px 0 0", fontSize: 16, lineHeight: 1.55, color: "rgba(255,255,255,0.55)" }}>
                  Nourish your MIND with weekly wellbeing tips, news, and product offers.
                </p>
              </div>
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: "flex", alignItems: "center", height: 52, border: "1px solid rgba(255,255,255,0.25)", borderRadius: 9999, padding: "0 6px 0 20px" }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    disabled={submitting}
                    aria-label="Email address"
                    style={{ flex: 1, height: "100%", background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: 14 }}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{ height: 36, borderRadius: 9999, border: "none", background: "#fff", color: "#000", padding: "0 24px", fontSize: 14, fontWeight: 600, cursor: submitting ? "default" : "pointer", opacity: submitting ? 0.6 : 1 }}
                  >
                    {submitting ? "..." : "Subscribe"}
                  </button>
                </div>
                {message ? <p style={{ margin: "8px 0 0", fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{message}</p> : null}
              </form>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12, paddingTop: 4 }}>
              {FOOTER_GROUPS.map((group) => (
                <div key={group.key} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <p style={{ margin: 0, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(255,255,255,0.92)", fontWeight: 900 }}>{group.title}</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href} style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, textDecoration: "none" }}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <h2 style={{ margin: 0, fontSize: 40, fontWeight: 700 }}>Stay Informed</h2>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.55)" }}>
                Nourish your MIND with weekly wellbeing tips, news, and product offers.
              </p>
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: "flex", alignItems: "center", height: 48, border: "1px solid rgba(255,255,255,0.25)", borderRadius: 9999, padding: "0 4px 0 16px" }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    disabled={submitting}
                    aria-label="Email address"
                    style={{ flex: 1, height: "100%", background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: 14 }}
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    style={{ height: 36, borderRadius: 9999, border: "none", background: "#fff", color: "#000", padding: "0 20px", fontSize: 12, fontWeight: 600, cursor: submitting ? "default" : "pointer", opacity: submitting ? 0.6 : 1 }}
                  >
                    {submitting ? "..." : "Subscribe"}
                  </button>
                </div>
                {message ? <p style={{ margin: "8px 0 0", fontSize: 12, color: "rgba(255,255,255,0.45)" }}>{message}</p> : null}
              </form>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.10)" }}>
              {FOOTER_GROUPS.map((group) => {
                const isOpen = openGroup === group.key;
                return (
                  <div key={group.key} style={{ borderBottom: "1px solid rgba(255,255,255,0.10)" }}>
                    <button
                      type="button"
                      onClick={() => setOpenGroup(isOpen ? null : group.key)}
                      aria-expanded={isOpen}
                      style={{ width: "100%", padding: "16px 0", background: "transparent", border: "none", color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left", cursor: "pointer" }}
                    >
                      <span style={{ fontSize: 16, fontWeight: 500 }}>{group.title}</span>
                      <span style={{ fontSize: 20, lineHeight: 1, transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 200ms" }}>+</span>
                    </button>
                    {isOpen ? (
                      <ul style={{ margin: 0, padding: "0 0 16px 4px", listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                        {group.items.map((item) => (
                          <li key={item.label}>
                            <Link href={item.href} style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, textDecoration: "none" }}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ marginTop: isDesktop ? 28 : 40, paddingTop: isDesktop ? 22 : 32 }}>
          <div style={{ display: "flex", flexDirection: isDesktop ? "row" : "column", gap: 16, alignItems: isDesktop ? "center" : "flex-start", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              {[
                { label: "Instagram", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                { label: "YouTube", d: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
                { label: "LinkedIn", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" },
                { label: "X", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.26 5.636 5.905-5.636zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
              ].map(({ label, d }) => (
                <a key={label} href="#" aria-label={label} style={{ color: "rgba(255,255,255,0.35)", display: "inline-flex" }}>
                  <svg style={{ width: 20, height: 20, fill: "currentColor" }} viewBox="0 0 24 24"><path d={d} /></svg>
                </a>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 20, rowGap: 4, fontSize: 12, color: "rgba(255,255,255,0.30)" }}>
              <span>© {new Date().getFullYear()} Nirogyn Healthcare Pvt. Ltd. All rights reserved.</span>
              <Link href="/privacy" style={{ color: "rgba(255,255,255,0.60)", textDecoration: "none" }}>Privacy</Link>
              <Link href="/terms" style={{ color: "rgba(255,255,255,0.60)", textDecoration: "none" }}>Terms</Link>
              <Link href="/disclaimer" style={{ color: "rgba(255,255,255,0.60)", textDecoration: "none" }}>Disclaimer</Link>
            </div>
          </div>

          <div style={{ overflow: isDesktop ? "hidden" : "visible", paddingTop: isDesktop ? 28 : 48, display: "flex", justifyContent: "center" }}>
            <Link href="/" style={{ display: "block", width: "max-content", margin: "0 auto", textAlign: "center", lineHeight: 1, color: "#fff", fontSize: isDesktop ? "clamp(4.25rem, 12vw, 11rem)" : "clamp(3.4rem, 16vw, 7.5rem)", fontWeight: 900, letterSpacing: isDesktop ? "-0.02em" : "-0.01em", textDecoration: "none" }}>
              NIROGYN
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}