import Link from "next/link";
import { company, navigation, products } from "@/data/site";
import { Logo } from "./logo";
import { Container } from "./ui";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ink-800 bg-ink-900 text-ink-300">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo tone="light" />
          <p className="mt-4 max-w-sm text-small text-ink-300">{company.tagline}</p>
          <p className="mt-4 text-small text-ink-300">
            {company.address}
            <br />
            {company.email}
          </p>
        </div>

        <nav aria-label="Products">
          <h2 className="font-mono text-eyebrow font-medium uppercase text-ink-100">Products</h2>
          <ul className="mt-4 space-y-2.5 text-small">
            {products.map((p) => (
              <li key={p.id}>
                <Link href={`/#${p.id}`} className="rounded-sm hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="font-mono text-eyebrow font-medium uppercase text-ink-100">Company</h2>
          <ul className="mt-4 space-y-2.5 text-small">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-sm hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-ink-800">
        <Container className="flex flex-col gap-2 py-6 text-small sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {company.copyrightYear} {company.name}
          </p>
          <p className="font-medium text-ink-100">{company.disclaimer}</p>
        </Container>
      </div>
    </footer>
  );
}
