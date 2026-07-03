const TRUST_ITEMS = [
  { icon: "🛡", title: "Expert-Backed", sub: "Trusted by health professionals" },
  { icon: "🧪", title: "Evidence-Based", sub: "Science you can rely on" },
  { icon: "◷", title: "Easy to Understand", sub: "Simple, clear & actionable" },
  { icon: "◎", title: "For the Whole Family", sub: "Health for every stage of life" },
];

export default function TrustBar() {
  return (
    <div className="px-5 pb-14 sm:px-8 lg:px-16 lg:pb-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {TRUST_ITEMS.map(({ icon, title, sub }) => (
        <div className="flex items-start gap-3 rounded-2xl border border-[rgba(26,60,30,0.12)] bg-[rgba(249,245,238,0.8)] p-4 shadow-[0_8px_20px_rgba(26,60,30,0.05)]" key={title}>
          <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(126,200,90,0.2)] text-base">{icon}</span>
          <div>
            <div className="text-sm font-semibold text-[var(--forest)]">{title}</div>
            <div className="mt-1 text-xs leading-5 text-[var(--text-muted)]">{sub}</div>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
