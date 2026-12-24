import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { login } from "@/app/actions";
import { AuthForm } from "@/components/auth-form";
import { Container, PageHeader } from "@/components/ui";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to manage your ACE subscription and download the tools.",
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  if (await getCurrentUser()) redirect("/subscriptions");
  const next = (await searchParams).next === "/downloads" ? "/downloads" : undefined;

  return (
    <>
      <PageHeader eyebrow="Log in" title="Welcome back" lead="Log in to manage your subscription and downloads." />
      <Container className="py-14 sm:py-16">
        <div className="max-w-md">
          <AuthForm mode="login" action={login} next={next} />
          <p className="mt-6 text-small text-ink-600">
            New to ACE?{" "}
            <Link
              href={next ? `/signup?next=${next}` : "/signup"}
              className="rounded-sm font-semibold text-accent-700 underline underline-offset-4 hover:text-accent-900"
            >
              Create an account
            </Link>
          </p>
        </div>
      </Container>
    </>
  );
}
