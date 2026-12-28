/**
 * All company, product, plan and download content for the ACE website.
 * Plans and downloads are copied into SQLite when the app first opens it, and
 * the pages read them from there. Everything else is read from this file directly.
 *
 * ACE Pvt. Ltd. is a fictional company created for academic coursework.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ProductId = "ace" | "marshal" | "harbinger" | "jester" | "styx";

export interface Product {
  id: ProductId;
  name: string;
  /** One-line role, shown under the name. */
  role: string;
  summary: string;
  features: string[];
}

export interface Plan {
  id: "starter" | "business" | "enterprise";
  name: string;
  /** Yearly price in Nepalese rupees. Placeholder: change freely. */
  priceNpr: number;
  audience: string;
  servers: string;
  users: string;
  support: string;
  responseTime: string;
  products: ProductId[];
  extras: string[];
  highlighted?: boolean;
}

export interface Department {
  name: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export interface Download {
  id: ProductId;
  name: string;
  description: string;
  version: string;
  released: string;
  /** File inside the download-files folder. */
  filename: string;
}

export interface NavItem {
  href: string;
  label: string;
}

// ---------------------------------------------------------------------------
// Company
// ---------------------------------------------------------------------------

export const company = {
  name: "ACE Pvt. Ltd.",
  shortName: "ACE",
  productFullName: "Application Coordination Environment",
  city: "Kathmandu",
  country: "Nepal",
  staff: 60,
  email: "hello@ace.example",
  address: "Kathmandu, Nepal",
  copyrightYear: 2026,
  disclaimer: "Fictional company created for academic coursework",
  tagline: "Self-hosted project and service management for teams that run their own infrastructure.",
} as const;

export const navigation: NavItem[] = [
  { href: "/subscriptions", label: "Subscriptions" },
  { href: "/downloads", label: "Downloads" },
  { href: "/about_us", label: "About us" },
];

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export const products: Product[] = [
  {
    id: "ace",
    name: "ACE",
    role: "Project manager and central dashboard",
    summary: "Plan work, track projects and see the state of every service from one place.",
    features: [
      "Projects, milestones and task boards with role-based access",
      "One dashboard for service status, scan results and policy checks",
      "Audit log of changes made through ACE and its tools",
      "Runs on your own hardware, with no calls home for your data",
    ],
  },
  {
    id: "marshal",
    name: "Marshal",
    role: "Process manager",
    summary: "Start, stop and monitor the services your applications depend on.",
    features: [
      "Declarative service definitions with start order and dependencies",
      "Automatic restarts with back-off limits",
      "Health checks, resource usage and log tailing per service",
      "Start and stop services from the ACE dashboard or the command line",
    ],
  },
  {
    id: "harbinger",
    name: "Harbinger",
    role: "Port scanner",
    summary: "Find the services you have exposed before someone else does.",
    features: [
      "Scheduled and on-demand scans of hosts and address ranges",
      "Service and version detection on open ports",
      "Change reports that highlight newly exposed services",
      "Scope limits so scans only touch systems you approve",
    ],
  },
  {
    id: "jester",
    name: "Jester",
    role: "Configuration policy checker",
    summary: "Check configuration files against the policies your team has agreed on.",
    features: [
      "Policies written as readable rules kept under version control",
      "Checks for common services, operating system settings and app configs",
      "Pass, warn and fail results with the file and line that caused them",
      "Run on a schedule, before a release, or from a CI pipeline",
    ],
  },
  {
    id: "styx",
    name: "Styx",
    role: "Connection tarpit",
    summary: "Slow down suspicious connections so they waste their time, not yours.",
    features: [
      "Tarpit listeners on unused or decoy ports",
      "Rules to hold connections that match suspicious patterns",
      "Connection records with source, port and duration",
      "Low resource use, so it can run on existing hosts",
    ],
  },
];

export function getProduct(id: ProductId): Product {
  const product = products.find((p) => p.id === id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
}

// ---------------------------------------------------------------------------
// Self-hosting steps (Home page)
// ---------------------------------------------------------------------------

export const selfHostingSteps: { title: string; detail: string }[] = [
  {
    title: "Choose a plan",
    detail: "Pick a yearly subscription. It covers the licence, every update released during the year and support.",
  },
  {
    title: "Install on your servers",
    detail: "Get the software from the downloads page and run it on your own hardware or private cloud.",
  },
  {
    title: "Connect your services",
    detail: "Add your projects and services to the dashboard. Their data stays on your servers.",
  },
  {
    title: "Update and renew",
    detail: "Apply updates when it suits your team, and renew once a year to keep updates and support.",
  },
];

// ---------------------------------------------------------------------------
// Subscriptions
// ---------------------------------------------------------------------------

export const paymentNote =
  "Payment is simulated. Choosing a plan activates it straight away, no card details are asked for and nothing is charged. Prices are placeholders for coursework.";

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    priceNpr: 150000,
    audience: "Small teams running a handful of servers",
    servers: "Up to 5 servers",
    users: "Up to 15 users",
    support: "Email support, business hours",
    responseTime: "2 business days",
    products: ["ace", "marshal"],
    extras: ["All updates during the subscription year", "Installation guide and documentation"],
  },
  {
    id: "business",
    name: "Business",
    priceNpr: 450000,
    audience: "Growing companies with several teams and environments",
    servers: "Up to 25 servers",
    users: "Up to 75 users",
    support: "Email and phone support, business hours",
    responseTime: "1 business day",
    products: ["ace", "marshal", "harbinger", "jester"],
    extras: ["All updates during the subscription year", "One remote onboarding session"],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceNpr: 1200000,
    audience: "Organisations with larger estates or strict requirements",
    servers: "Unlimited servers",
    users: "Unlimited users",
    support: "Priority email and phone support",
    responseTime: "4 business hours",
    products: ["ace", "marshal", "harbinger", "jester", "styx"],
    extras: [
      "All updates during the subscription year",
      "Named support contact",
      "Help planning installation and upgrades",
    ],
  },
];

export const subscriptionFaq: { question: string; answer: string }[] = [
  {
    question: "What does the yearly subscription include?",
    answer:
      "The licence to run the software on your own servers, every update released during the year, and support at the level of your plan.",
  },
  {
    question: "What happens if we cancel?",
    answer: "Your subscription ends immediately and downloads are locked until you choose a plan again.",
  },
  {
    question: "Can we change plans during the year?",
    answer: "Yes. Choosing another plan replaces your current one and starts a new subscription year.",
  },
  {
    question: "Do you host the software for us?",
    answer:
      "No. ACE is self-hosted: it runs on servers you control. We provide the software, updates and support.",
  },
];

/** Formats a whole-rupee amount using Nepali/Indian digit grouping, e.g. 1,50,000. */
export function formatNpr(amount: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount);
}

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const story: string[] = [
  "ACE Pvt. Ltd. is a software company based in Kathmandu with about 60 staff. We build ACE, the Application Coordination Environment, and the tools that work with it.",
  "We started with a simple observation: many teams in the region keep their systems on their own servers, for reasons of cost, connectivity or policy, but most project and operations tools assume everything lives in someone else's cloud.",
  "So we build software that customers install and run themselves. They pay a yearly subscription for the licence, updates and support, and their data stays on their own machines.",
];

export const departments: Department[] = [
  {
    name: "Management",
    description: "Sets company direction, manages customer relationships and makes sure the other teams have what they need.",
  },
  {
    name: "IT and Security",
    description: "Runs our internal infrastructure and leads security work, including the mutual TLS rollout.",
  },
  {
    name: "Development",
    description: "Designs, builds and tests ACE, Marshal, Harbinger, Jester and Styx, and ships the yearly updates.",
  },
  {
    name: "HR",
    description: "Looks after hiring, onboarding, training and the wellbeing of everyone at ACE.",
  },
  {
    name: "Finance",
    description: "Handles subscriptions, invoicing, payroll and financial planning.",
  },
];

export const team: TeamMember[] = [
  { name: "Anjesh Shrestha", role: "Helpdesk" },
  { name: "Sampana Shrestha", role: "Finance" },
  { name: "Alice Basnet", role: "HR" },
  { name: "Biliva Gaihre", role: "Admin" },
  { name: "Abiral Karmacharya", role: "Lead Developer" },
];

// ---------------------------------------------------------------------------
// Downloads
// ---------------------------------------------------------------------------

export const downloads: Download[] = [
  {
    id: "ace",
    name: "ACE",
    description: "Project manager and central dashboard",
    version: "4.2.1",
    released: "2 December 2026",
    filename: "ace-4.2.1.txt",
  },
  {
    id: "marshal",
    name: "Marshal",
    description: "Process manager",
    version: "2.8.0",
    released: "18 November 2026",
    filename: "marshal-2.8.0.txt",
  },
  {
    id: "harbinger",
    name: "Harbinger",
    description: "Port scanner",
    version: "1.9.3",
    released: "30 October 2026",
    filename: "harbinger-1.9.3.txt",
  },
  {
    id: "jester",
    name: "Jester",
    description: "Configuration policy checker",
    version: "3.1.0",
    released: "9 October 2026",
    filename: "jester-3.1.0.txt",
  },
  {
    id: "styx",
    name: "Styx",
    description: "Connection tarpit",
    version: "1.4.0",
    released: "21 September 2026",
    filename: "styx-1.4.0.txt",
  },
];
