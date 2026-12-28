import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader, SectionHeading } from "@/components/ui";
import { company, departments, products, story, team } from "@/data/site";

export const metadata: Metadata = {
  title: "About us",
  description: `${company.name} is a ${company.city}-based software company of about ${company.staff} people.`,
};

export default function AboutUsPage() {
  const facts = [
    { label: "Based in", value: `${company.city}, ${company.country}` },
    { label: "Team", value: `About ${company.staff} people` },
    { label: "Products", value: `${products.length} self-hosted tools` },
    { label: "Business model", value: "Yearly subscription" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Software for teams that keep their own servers"
        lead={`${company.name} builds ${company.shortName}, the ${company.productFullName}, from ${company.city}.`}
      />

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <section aria-labelledby="story-title">
          <h2 id="story-title" className="text-h2 font-semibold text-ink-900">
            Our story
          </h2>
          <div className="mt-5 space-y-4 text-lead text-ink-600">
            {story.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </section>
        <aside aria-label="Company facts">
          <dl className="divide-y divide-ink-100 rounded-lg border border-ink-200">
            {facts.map((fact) => (
              <div key={fact.label} className="px-5 py-4">
                <dt className="font-mono text-eyebrow font-medium uppercase text-ink-500">{fact.label}</dt>
                <dd className="mt-1 text-body font-semibold text-ink-900">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>

      <section aria-labelledby="departments-title" className="border-t border-ink-100 bg-ink-25 py-16 sm:py-20">
        <Container>
          <SectionHeading
            id="departments-title"
            eyebrow="How we are organised"
            title="Departments"
            lead="Five departments work together to build, ship and support ACE."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept, i) => (
              <li key={dept.name} className="rounded-lg border border-ink-200 bg-white p-6">
                <span className="font-mono text-small font-medium text-accent-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-h3 font-semibold text-ink-900">{dept.name}</h3>
                <p className="mt-2 text-body text-ink-600">{dept.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="team-title" className="border-t border-ink-100 py-16 sm:py-20">
        <Container>
          <SectionHeading
            id="team-title"
            eyebrow="Who we are"
            title="Meet the team"
            lead="The people to know at ACE, and what they look after."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li key={member.name} className="rounded-lg border border-ink-200 bg-white p-6">
                <h3 className="text-h3 font-semibold text-ink-900">{member.name}</h3>
                <p className="mt-1 text-body text-ink-600">{member.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-ink-100 py-16">
        <Container className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lead text-ink-700">Ready to run ACE on your own servers?</p>
          <ButtonLink href="/subscriptions">View plans</ButtonLink>
        </Container>
      </section>
    </>
  );
}
