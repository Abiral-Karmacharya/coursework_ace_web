import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonVariant = "primary" | "secondary" | "inverse";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-small font-semibold transition-colors";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-accent-700 text-white hover:bg-accent-800",
  secondary: "border border-ink-300 bg-white text-ink-900 hover:border-ink-500 hover:bg-ink-50",
  inverse: "bg-white text-accent-800 hover:bg-accent-50",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-eyebrow font-medium uppercase text-accent-700 ${className}`}>{children}</p>
  );
}

export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: ReactNode }) {
  return (
    <header className="border-b border-ink-100 bg-ink-25">
      <Container className="py-14 sm:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-h1 font-semibold text-ink-900">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-lead text-ink-600">{lead}</p> : null}
      </Container>
    </header>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="mt-2 text-h2 font-semibold text-ink-900">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-lead text-ink-600">{lead}</p> : null}
    </div>
  );
}

export function Notice({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`flex gap-3 rounded-md border border-accent-200 bg-accent-50 px-4 py-3 text-small text-ink-800 ${className}`}
    >
      <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-700" />
      <div>{children}</div>
    </div>
  );
}
