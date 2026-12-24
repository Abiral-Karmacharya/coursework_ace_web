import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signup } from "@/app/actions";
import { AuthForm } from "@/components/auth-form";
import { Container, Notice, PageHeader } from "@/components/ui";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create an ACE account to choose a plan and download the tools.",
};

export default async function SignupPage({ searchParams }: PageProps<"/signup">) {
  if (await getCurrentUser()) redirect("/subscriptions");
  const next = (await searchParams).next === "/downloads" ? "/downloads" : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Sign up"
        title="Create an account"
        lead="An account lets you choose a plan and download the ACE tools."
      />
      <Container className="py-14 sm:py-16">
        <div className="max-w-md">
          <Notice className="mb-8">
            <strong className="font-semibold">Do not use a real password.</strong> This is a coursework demo for a
            fictional company. Make up a password you do not use anywhere else.
          </Notice>
          <AuthForm mode="signup" action={signup} next={next} />
          <p className="mt-6 text-small text-ink-600">
            Already have an account?{" "}
            <Link
              href={next ? `/login?next=${next}` : "/login"}
              className="rounded-sm font-semibold text-accent-700 underline underline-offset-4 hover:text-accent-900"
            >
              Log in
            </Link>
          </p>
        </div>
      </Container>
    </>
  );
}
