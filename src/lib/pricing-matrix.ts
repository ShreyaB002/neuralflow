// Pure JS pricing matrix — no React, no re-renders
// All price mutations happen via vanilla DOM .textContent writes

export type Currency = "INR" | "USD" | "EUR";
export type Cycle = "monthly" | "annual";

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
};

// Base monthly prices
const BASE_PRICES = {
  starter:    { INR: 2999,  USD: 36,  EUR: 33  },
  pro:        { INR: 7999,  USD: 96,  EUR: 89  },
  enterprise: { INR: 19999, USD: 240, EUR: 221 },
} as const;

export type PlanKey = keyof typeof BASE_PRICES;

const ANNUAL_DISCOUNT = 0.8; // 20% off

export function getPrice(plan: PlanKey, currency: Currency, cycle: Cycle): string {
  const base = BASE_PRICES[plan][currency];
  const price = cycle === "annual" ? Math.round(base * ANNUAL_DISCOUNT) : base;
  return `${CURRENCY_SYMBOLS[currency]}${price.toLocaleString()}`;
}

export function getAnnualSavings(plan: PlanKey, currency: Currency): string {
  const monthly = BASE_PRICES[plan][currency];
  const savings = Math.round(monthly * 12 * 0.2);
  return `${CURRENCY_SYMBOLS[currency]}${savings.toLocaleString()}`;
}

// All plan metadata (static — never changes)
export const PLANS = [
  {
    key: "starter" as PlanKey,
    name: "Starter",
    description: "Perfect for small teams exploring AI automation.",
    highlight: false,
    badge: null,
    features: [
      "5 AI automation pipelines",
      "10,000 monthly data events",
      "Standard analytics dashboard",
      "Email support",
      "1 workspace",
      "REST API access",
    ],
    cta: "Get Started Free",
  },
  {
    key: "pro" as PlanKey,
    name: "Pro",
    description: "For growing teams who demand peak performance.",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited AI pipelines",
      "1M monthly data events",
      "Advanced analytics & insights",
      "Priority 24/7 support",
      "10 workspaces",
      "GraphQL + REST API",
      "Custom integrations",
      "Team collaboration tools",
    ],
    cta: "Start Pro Trial",
  },
  {
    key: "enterprise" as PlanKey,
    name: "Enterprise",
    description: "Bespoke solutions for large-scale data operations.",
    highlight: false,
    badge: "Best Value",
    features: [
      "Everything in Pro",
      "Unlimited data events",
      "Dedicated AI model tuning",
      "SLA-backed 99.99% uptime",
      "Unlimited workspaces",
      "On-premise deployment",
      "Custom SSO & SAML",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
  },
] as const;
