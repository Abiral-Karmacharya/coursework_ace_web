import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="font-mono text-eyebrow font-medium uppercase text-accent-700">404</p>
      <h1 className="mt-3 text-h1 font-semibold text-ink-900">Page not found</h1>
      <p className="mt-4 max-w-xl text-lead text-ink-600">The page you are looking for does not exist or has moved.</p>
      <ButtonLink href="/" className="mt-8">
        Back to home
      </ButtonLink>
    </Container>
  );
}
