import Link from "next/link";

/**
 * ACE text logo: three offset bars (coordinated work streams) next to a
 * monospaced wordmark. Original mark, drawn inline so it needs no assets.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" width={28} height={28} aria-hidden="true" focusable="false" className={className}>
      <rect width="28" height="28" rx="6" fill="var(--color-accent-700)" />
      <rect x="6" y="7" width="10" height="3" rx="1.5" fill="#fff" />
      <rect x="6" y="12.5" width="16" height="3" rx="1.5" fill="#fff" />
      <rect x="12" y="18" width="10" height="3" rx="1.5" fill="#fff" />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 rounded-sm ${tone === "dark" ? "text-ink-900" : "text-white"}`}
    >
      <LogoMark />
      <span className="font-mono text-h3 font-semibold tracking-[0.12em]">ACE</span>
      <span className="sr-only">ACE Pvt. Ltd. home</span>
    </Link>
  );
}
