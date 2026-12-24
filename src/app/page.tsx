import Link from "next/link";
import { ArrowRightIcon, CheckIcon, ProductIcon, ServerIcon } from "@/components/icons";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { company, products, selfHostingSteps } from "@/data/site";

const consoleRows = [
  { name: "ace", label: "dashboard", state: "running" },
  { name: "marshal", label: "6 services supervised", state: "running" },
  { name: "harbinger", label: "last scan 02:00", state: "1 new port" },
  { name: "jester", label: "baseline policy", state: "2 failing" },
  { name: "styx", label: "3 decoy ports", state: "listening" },
];

function HeroConsole() {
  return (
    <figure className="overflow-hidden rounded-lg border border-ink-200 bg-white shadow-[0_1px_2px_rgba(22,22,27,0.06),0_12px_32px_-12px_rgba(22,22,27,0.18)]">
      <div className="flex items-center justify-between border-b border-ink-100 bg-ink-25 px-4 py-3">
        <div className="flex items-center gap-2 text-small font-medium text-ink-800">
          <ServerIcon className="h-4 w-4 text-ink-500" />
          ace.internal
        </div>
        <span className="rounded-sm bg-accent-50 px-2 py-0.5 font-mono text-caption font-medium text-accent-800">
          self-hosted
        </span>
      </div>
      <ul className="divide-y divide-ink-100 font-mono text-small">
        {consoleRows.map((row) => {
          const ok = row.state === "running" || row.state === "listening";
          return (
            <li key={row.name} className="flex items-center justify-between gap-4 px-4 py-3">
              <span className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${ok ? "bg-accent-600" : "bg-amber-500"}`}
                />
                <span className="font-semibold text-ink-900">{row.name}</span>
                <span className="truncate text-ink-500">{row.label}</span>
              </span>
              <span className={`shrink-0 ${ok ? "text-ink-600" : "text-amber-800"}`}>{row.state}</span>
            </li>
          );
        })}
      </ul>
      <figcaption className="border-t border-ink-100 px-4 py-2.5 text-caption text-ink-500">
        Illustration of the ACE dashboard. Sample data.
      </figcaption>
    </figure>
  );
}

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="hero-title" className="bg-grid border-b border-ink-100">
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow>{company.productFullName}</Eyebrow>
            <h1 id="hero-title" className="mt-4 text-display font-semibold text-ink-900">
              Run your projects and services on servers you control.
            </h1>
            <p className="mt-6 max-w-xl text-lead text-ink-600">
              ACE brings project management, process supervision and security checks into one self-hosted
              environment. You install it, your data stays with you, and a yearly subscription covers the
              licence, updates and support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/signup">Create an account</ButtonLink>
              <ButtonLink href="/subscriptions" variant="secondary">
                View plans
              </ButtonLink>
            </div>
          </div>
          <HeroConsole />
        </Container>
      </section>

      <section aria-labelledby="products-title" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="products-title"
            eyebrow="The suite"
            title="One dashboard, four focused tools"
            lead="ACE is the central dashboard. Each tool does one job well and reports back to it."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <li key={p.id} id={p.id} className="flex scroll-mt-20 flex-col bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-50 text-accent-700">
                  <ProductIcon id={p.id} />
                </span>
                <h3 className="mt-5 text-h3 font-semibold text-ink-900">{p.name}</h3>
                <p className="text-small font-medium text-accent-700">{p.role}</p>
                <p className="mt-3 text-body text-ink-600">{p.summary}</p>
                <ul className="mt-5 space-y-2.5 border-t border-ink-100 pt-5 text-small text-ink-700">
                  {p.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li className="flex flex-col justify-between bg-ink-50 p-6">
              <p className="text-body text-ink-700">
                Every plan includes ACE and Marshal. Larger plans add Harbinger, Jester and Styx.
              </p>
              <Link
                href="/subscriptions"
                className="mt-5 inline-flex items-center gap-1.5 self-start rounded-sm text-small font-semibold text-accent-700 hover:text-accent-900"
              >
                Compare plans
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <section aria-labelledby="hosting-title" className="border-y border-ink-100 bg-ink-25 py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="hosting-title"
            eyebrow="Self-hosting"
            title="How self-hosting works"
            lead="We provide the software. You decide where it runs."
          />
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {selfHostingSteps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-accent-700 pt-5">
                <span className="font-mono text-small font-medium text-accent-700">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-h3 font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-body text-ink-600">{step.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="cta-title" className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-8 rounded-lg bg-accent-800 px-6 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 id="cta-title" className="text-h2 font-semibold">
                See ACE running on your own terms
              </h2>
              <p className="mt-3 text-lead text-accent-100">
                Create an account, choose a plan and download the tools. This is a coursework demo, so payment is
                simulated.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/signup" variant="inverse">
                Create an account
              </ButtonLink>
              <Link
                href="/subscriptions"
                className="inline-flex items-center justify-center rounded-md border border-accent-300 px-4 py-2.5 text-small font-semibold text-white transition-colors hover:bg-accent-900"
              >
                View plans
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
