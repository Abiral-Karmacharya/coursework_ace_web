import type { Metadata } from "next";
import { DownloadIcon, ProductIcon } from "@/components/icons";
import { buttonClass, ButtonLink, Container, Notice, PageHeader } from "@/components/ui";
import { listDownloads } from "@/lib/downloads";
import { getCurrentUser } from "@/lib/session";
import { getActiveSubscription } from "@/lib/subscriptions";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Download ACE, Marshal, Harbinger, Jester and Styx with an active subscription.",
};

export default async function DownloadsPage() {
  const user = await getCurrentUser();
  const subscription = user ? getActiveSubscription(user.id) : null;
  const downloads = listDownloads();

  return (
    <>
      <PageHeader
        eyebrow="Downloads"
        title="Get the ACE tools"
        lead="Anyone can see the latest versions. Downloading needs an account with an active subscription."
      />
      <Container className="py-16 sm:py-20">
        {!subscription ? (
          <div className="mb-10 flex flex-col gap-5 rounded-lg border border-ink-200 bg-ink-25 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-body text-ink-700">
              {user ? "You need an active subscription to download files." : "Log in to download files."}
            </p>
            {user ? (
              <ButtonLink href="/subscriptions">Choose a plan</ButtonLink>
            ) : (
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/login?next=/downloads">Log in</ButtonLink>
                <ButtonLink href="/signup?next=/downloads" variant="secondary">
                  Sign up
                </ButtonLink>
              </div>
            )}
          </div>
        ) : null}

        <ul className="divide-y divide-ink-100 rounded-lg border border-ink-200 bg-white">
          {downloads.map((download) => (
            <li key={download.id} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-50 text-accent-700">
                <ProductIcon id={download.id} />
              </span>
              <div className="flex-1">
                <h2 className="text-h3 font-semibold text-ink-900">{download.name}</h2>
                <p className="text-small text-ink-600">{download.description}</p>
              </div>
              <p className="text-small text-ink-600 sm:text-right">
                <span className="font-mono font-medium text-ink-900">{download.version}</span>
                <br />
                {download.released}
              </p>
              {subscription ? (
                // A plain link: Next.js would prefetch a <Link>.
                <a href={`/api/downloads/${download.id}`} className={buttonClass("secondary")}>
                  <DownloadIcon className="h-4 w-4" />
                  Download <span className="sr-only">{download.name}</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
        <Notice className="mt-10">The files are small text placeholders for coursework, not real software.</Notice>
      </Container>
    </>
  );
}
