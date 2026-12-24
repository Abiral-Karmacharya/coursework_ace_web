import type { Metadata } from "next";
import { cancelSubscriptionAction, choosePlanAction } from "@/app/actions";
import { CheckIcon, MinusIcon } from "@/components/icons";
import { buttonClass, ButtonLink, Container, Notice, PageHeader, SectionHeading } from "@/components/ui";
import { formatNpr, getProduct, paymentNote, products, subscriptionFaq } from "@/data/site";
import { getCurrentUser } from "@/lib/session";
import { getActiveSubscription, listPlans } from "@/lib/subscriptions";

export const metadata: Metadata = {
  title: "Subscriptions",
  description: "Yearly ACE subscriptions covering the licence, updates and support.",
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Kathmandu" });

export default async function SubscriptionsPage() {
  const user = await getCurrentUser();
  const subscription = user ? getActiveSubscription(user.id) : null;
  const plans = listPlans();

  return (
    <>
      <PageHeader
        eyebrow="Subscriptions"
        title="Yearly plans for self-hosted teams"
        lead="Every plan is a yearly subscription. It covers the licence to run the software on your servers, all updates released during the year, and support."
      />

      <Container className="py-16 sm:py-20">
        <Notice className="mb-10 max-w-3xl">{paymentNote}</Notice>

        {user ? (
          <section
            aria-labelledby="current-title"
            className="mb-12 flex flex-col gap-5 rounded-lg border border-ink-200 bg-ink-25 p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 id="current-title" className="text-h3 font-semibold text-ink-900">
                {subscription ? `You are on the ${subscription.planName} plan` : "You have no active subscription"}
              </h2>
              <p className="mt-1 text-body text-ink-600">
                {subscription
                  ? `Active since ${dateFormat.format(subscription.startedAt)}, valid until ${dateFormat.format(subscription.expiresAt)}.`
                  : "Choose a plan below to unlock downloads."}
              </p>
            </div>
            {subscription ? (
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/downloads">Go to downloads</ButtonLink>
                <form action={cancelSubscriptionAction}>
                  <button type="submit" className={buttonClass("secondary")}>
                    Cancel subscription
                  </button>
                </form>
              </div>
            ) : null}
          </section>
        ) : null}

        <ul className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <li
              key={plan.id}
              className={`relative flex flex-col rounded-lg border bg-white p-7 ${
                plan.highlighted ? "border-accent-700 ring-1 ring-accent-700" : "border-ink-200"
              }`}
            >
              {plan.highlighted ? (
                <p className="absolute -top-3 left-7 rounded-sm bg-accent-700 px-2 py-0.5 font-mono text-caption font-medium uppercase tracking-wider text-white">
                  Recommended
                </p>
              ) : null}
              <h2 className="text-h3 font-semibold text-ink-900">{plan.name}</h2>
              <p className="mt-1 min-h-[3em] text-small text-ink-600">{plan.audience}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="text-small font-medium text-ink-600">NPR</span>
                <span className="text-h1 font-semibold text-ink-900">{formatNpr(plan.priceNpr)}</span>
              </p>
              <p className="text-small text-ink-500">per year, placeholder price</p>

              <dl className="mt-6 space-y-2 border-y border-ink-100 py-5 text-small">
                {[
                  ["Servers", plan.servers],
                  ["Users", plan.users],
                  ["Support", plan.support],
                  ["Response", plan.responseTime],
                ].map(([term, value]) => (
                  <div key={term} className="flex justify-between gap-4">
                    <dt className="text-ink-500">{term}</dt>
                    <dd className="text-right font-medium text-ink-800">{value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-5 text-small font-semibold text-ink-900">Includes</h3>
              <ul className="mt-3 flex-1 space-y-2.5 text-small text-ink-700">
                {plan.products.map((id) => (
                  <li key={id} className="flex gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" />
                    <span>
                      <span className="font-medium text-ink-900">{getProduct(id).name}</span>{" "}
                      <span className="text-ink-500">({getProduct(id).role.toLowerCase()})</span>
                    </span>
                  </li>
                ))}
                {plan.extras.map((extra) => (
                  <li key={extra} className="flex gap-2.5">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" />
                    {extra}
                  </li>
                ))}
              </ul>

              {!user ? (
                <ButtonLink
                  href="/signup"
                  variant={plan.highlighted ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  Sign up for {plan.name}
                </ButtonLink>
              ) : subscription?.planId === plan.id ? (
                <p className="mt-8 rounded-md bg-accent-50 px-4 py-2.5 text-center text-small font-semibold text-accent-800">
                  Your current plan
                </p>
              ) : (
                <form action={choosePlanAction} className="mt-8">
                  <input type="hidden" name="plan" value={plan.id} />
                  <button type="submit" className={buttonClass(plan.highlighted ? "primary" : "secondary", "w-full")}>
                    {subscription ? "Switch to" : "Choose"} {plan.name}
                  </button>
                </form>
              )}
            </li>
          ))}
        </ul>
      </Container>

      <section aria-labelledby="compare-title" className="border-t border-ink-100 bg-ink-25 py-16 sm:py-20">
        <Container>
          <SectionHeading id="compare-title" title="Compare products by plan" />
          <div className="mt-8 overflow-x-auto rounded-lg border border-ink-200 bg-white">
            <table className="w-full min-w-[36rem] text-left text-small">
              <caption className="sr-only">Products included in each plan</caption>
              <thead className="bg-ink-50 text-ink-700">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Product
                  </th>
                  {plans.map((plan) => (
                    <th key={plan.id} scope="col" className="px-5 py-3 text-center font-semibold">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {products.map((product) => (
                  <tr key={product.id}>
                    <th scope="row" className="px-5 py-3.5 font-medium text-ink-900">
                      {product.name}
                      <span className="block font-normal text-ink-500">{product.role}</span>
                    </th>
                    {plans.map((plan) => {
                      const included = plan.products.includes(product.id);
                      return (
                        <td key={plan.id} className="px-5 py-3.5 text-center">
                          {included ? (
                            <CheckIcon className="mx-auto h-5 w-5 text-accent-700" />
                          ) : (
                            <MinusIcon className="mx-auto h-5 w-5 text-ink-300" />
                          )}
                          <span className="sr-only">{included ? "Included" : "Not included"}</span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section aria-labelledby="faq-title" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <SectionHeading id="faq-title" title="Questions about subscriptions" />
          <dl className="divide-y divide-ink-100 border-y border-ink-100">
            {subscriptionFaq.map((item) => (
              <div key={item.question} className="py-5">
                <dt className="text-body font-semibold text-ink-900">{item.question}</dt>
                <dd className="mt-2 text-body text-ink-600">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
