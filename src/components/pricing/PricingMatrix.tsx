"use client";

import type React from "react";
import { useRef } from "react";
import {
  getPrice,
  getAnnualSavings,
  PLANS,
  type Currency,
  type Cycle,
  type PlanKey,
} from "@/lib/pricing-matrix";
import { CheckIcon, SparklesIcon } from "@/components/ui/Icons";
import { useEntranceAnimation } from "@/hooks/useEntranceAnimation";

// ─────────────────────────────────────────────
// Types for ref map
// ─────────────────────────────────────────────
type PriceRefs = {
  [K in PlanKey]: React.RefObject<HTMLSpanElement | null>;
};
type SavingsRefs = {
  [K in PlanKey]: React.RefObject<HTMLParagraphElement | null>;
};

// ─────────────────────────────────────────────
// Vanilla JS DOM mutation helper
// ─────────────────────────────────────────────
function mutatePriceNodes(
  priceRefs: PriceRefs,
  savingsRefs: SavingsRefs,
  cycle: Cycle,
  currency: Currency
) {
  for (const plan of PLANS) {
    const priceNode = priceRefs[plan.key].current;
    if (priceNode) {
      const newPrice = getPrice(plan.key, currency, cycle);
      if (priceNode.textContent !== newPrice) {
        priceNode.animate(
          [
            { opacity: 0, transform: "scale(0.95)" },
            { opacity: 1, transform: "scale(1)" }
          ],
          { duration: 300, easing: "ease-in-out" }
        );
        priceNode.textContent = newPrice;
      }
    }
    const savingsNode = savingsRefs[plan.key].current;
    if (savingsNode) {
      const newSavings =
        cycle === "annual"
          ? `Save ${getAnnualSavings(plan.key, currency)}/yr`
          : "Switch to annual to save";
      if (savingsNode.textContent !== newSavings) {
        savingsNode.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 300, easing: "ease-in-out" }
        );
        savingsNode.textContent = newSavings;
      }
      savingsNode.style.color =
        cycle === "annual" ? "var(--color-success)" : "var(--color-muted)";
    }
  }
}

// ─────────────────────────────────────────────
// Active state helpers (no useState — mutable JS)
// ─────────────────────────────────────────────
function updateToggleUI(
  cycleRefs: { monthly: React.RefObject<HTMLButtonElement | null>; annual: React.RefObject<HTMLButtonElement | null> },
  currencyRefs: { [K in Currency]: React.RefObject<HTMLButtonElement | null> },
  cycle: Cycle,
  currency: Currency
) {
  const cycles: Cycle[] = ["monthly", "annual"];
  cycles.forEach((c) => {
    const btn = cycleRefs[c].current;
    if (!btn) return;
    if (c === cycle) {
      btn.setAttribute("data-active", "true");
      btn.style.background = "var(--gradient-primary)";
      btn.style.color = "white";
      btn.style.borderColor = "transparent";
    } else {
      btn.removeAttribute("data-active");
      btn.style.background = "transparent";
      btn.style.color = "var(--color-text-secondary)";
      btn.style.borderColor = "var(--color-border)";
    }
  });

  const currencies: Currency[] = ["INR", "USD", "EUR"];
  currencies.forEach((cur) => {
    const btn = currencyRefs[cur].current;
    if (!btn) return;
    if (cur === currency) {
      btn.setAttribute("data-active", "true");
      btn.style.background = "rgba(99,102,241,0.2)";
      btn.style.color = "var(--color-primary-light)";
      btn.style.borderColor = "rgba(99,102,241,0.4)";
    } else {
      btn.removeAttribute("data-active");
      btn.style.background = "transparent";
      btn.style.color = "var(--color-text-secondary)";
      btn.style.borderColor = "var(--color-border)";
    }
  });
}

// ─────────────────────────────────────────────
// Pricing Card
// ─────────────────────────────────────────────
interface PricingCardProps {
  plan: (typeof PLANS)[number];
  priceRef: React.RefObject<HTMLSpanElement | null>;
  savingsRef: React.RefObject<HTMLParagraphElement | null>;
}

function PricingCard({ plan, priceRef, savingsRef }: PricingCardProps) {
  return (
    <article
      className={`pricing-card animate-on-scroll glass-card shimmer bg-[#114C5A] bg-opacity-50 backdrop-blur-lg border border-[#D9E8E2]/10 h-full ${plan.highlight ? "featured" : ""}`}
      aria-label={`${plan.name} pricing plan`}
      style={{ position: "relative" }}
    >
      {/* Badge */}
      {plan.badge && (
        <div
          style={{ position: "absolute", top: "-0.75rem", right: "1.5rem" }}
        >
          <span
            className={`badge ${plan.highlight ? "badge-primary" : "badge-gold"}`}
            style={{ fontSize: "0.7rem" }}
          >
            <SparklesIcon className="w-3 h-3" />
            {plan.badge}
          </span>
        </div>
      )}

      {/* Plan name & description */}
      <header style={{ marginBottom: "1.5rem" }}>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "var(--color-heading)",
            marginBottom: "0.375rem",
          }}
        >
          {plan.name}
        </h3>
        <p style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)" }}>
          {plan.description}
        </p>
      </header>

      {/* Price — DOM node targeted by useRef */}
      <div style={{ marginBottom: "0.5rem" }}>
        <span
          ref={priceRef}
          style={{
            fontSize: "clamp(2rem, 4vw, 2.75rem)",
            fontWeight: 800,
            fontFamily: "var(--font-display)",
            color: plan.highlight ? "var(--color-primary-light)" : "var(--color-heading)",
            letterSpacing: "-0.04em",
          }}
        >
          {getPrice(plan.key, "USD", "monthly")}
        </span>
        <span
          style={{
            fontSize: "0.875rem",
            color: "var(--color-muted)",
            marginLeft: "0.375rem",
          }}
        >
          /mo
        </span>
      </div>

      {/* Savings indicator */}
      <p
        ref={savingsRef}
        style={{
          fontSize: "0.8rem",
          color: "var(--color-muted)",
          marginBottom: "1.75rem",
          minHeight: "1.2em",
          transition: "color 300ms ease-in-out",
        }}
      >
        Switch to annual to save
      </p>

      {/* CTA */}
      <a
        href="#contact"
        className={plan.highlight ? "btn-primary" : "btn-secondary"}
        style={{ width: "100%", justifyContent: "center", marginBottom: "2rem" }}
        id={`pricing-cta-${plan.key}`}
      >
        {plan.cta}
      </a>

      {/* Divider */}
      <div className="section-divider" style={{ marginBottom: "1.5rem" }} />

      {/* Feature list */}
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {plan.features.map((feat) => (
          <li
            key={feat}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.625rem",
              fontSize: "0.875rem",
              color: "var(--color-text-secondary)",
            }}
          >
            <CheckIcon
              className="w-4 h-4"
              style={{ color: plan.highlight ? "var(--color-primary-light)" : "var(--color-success)", flexShrink: 0, marginTop: "2px" }}
            />
            {feat}
          </li>
        ))}
      </ul>
    </article>
  );
}

// ─────────────────────────────────────────────
// Main PricingMatrix component
// ─────────────────────────────────────────────
export default function PricingMatrix() {
  const containerRef = useEntranceAnimation();
  
  // Active state lives in plain mutable JS refs — NEVER useState for these
  const activeCycleRef = useRef<Cycle>("monthly");
  const activeCurrencyRef = useRef<Currency>("USD");

  // Price text node refs
  const priceRefs: PriceRefs = {
    starter: useRef<HTMLSpanElement>(null),
    pro: useRef<HTMLSpanElement>(null),
    enterprise: useRef<HTMLSpanElement>(null),
  };

  const savingsRefs: SavingsRefs = {
    starter: useRef<HTMLParagraphElement>(null),
    pro: useRef<HTMLParagraphElement>(null),
    enterprise: useRef<HTMLParagraphElement>(null),
  };

  // Toggle button refs
  const cycleBtnRefs = {
    monthly: useRef<HTMLButtonElement>(null),
    annual: useRef<HTMLButtonElement>(null),
  };

  const currencyBtnRefs = {
    INR: useRef<HTMLButtonElement>(null),
    USD: useRef<HTMLButtonElement>(null),
    EUR: useRef<HTMLButtonElement>(null),
  };

  // ── Handlers — NO setState calls ──
  const handleCycleChange = (cycle: Cycle) => {
    activeCycleRef.current = cycle;
    mutatePriceNodes(priceRefs, savingsRefs, cycle, activeCurrencyRef.current);
    updateToggleUI(cycleBtnRefs, currencyBtnRefs, cycle, activeCurrencyRef.current);
  };

  const handleCurrencyChange = (currency: Currency) => {
    activeCurrencyRef.current = currency;
    mutatePriceNodes(priceRefs, savingsRefs, activeCycleRef.current, currency);
    updateToggleUI(cycleBtnRefs, currencyBtnRefs, activeCycleRef.current, currency);
  };

  const toggleButtonBase: React.CSSProperties = {
    padding: "0.5rem 1.125rem",
    borderRadius: "8px",
    border: "1px solid var(--color-border)",
    cursor: "pointer",
    fontFamily: "var(--font-main)",
    fontWeight: 600,
    fontSize: "0.875rem",
    transition: "background 200ms ease-out, color 200ms ease-out, border-color 200ms ease-out",
    background: "transparent",
    color: "var(--color-text-secondary)",
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-20"
      style={{
        position: "relative",
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,200,1,0.04) 0%, transparent 60%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef as React.RefObject<HTMLDivElement>}>
        {/* Section header */}
        <header style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="section-label" style={{ marginBottom: "1rem" }}>
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="display-lg"
            style={{ marginBottom: "1rem" }}
          >
            Simple, transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--color-text-secondary)",
              maxWidth: "500px",
              margin: "0 auto 2.5rem",
            }}
          >
            No hidden fees. No surprises. Upgrade or downgrade at any time.
          </p>

          {/* Controls row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            {/* Billing cycle toggle */}
            <div
              role="group"
              aria-label="Billing cycle"
              style={{
                display: "flex",
                gap: "0.375rem",
                background: "var(--color-glass)",
                padding: "0.25rem",
                borderRadius: "10px",
                border: "1px solid var(--color-border)",
                backdropFilter: "var(--blur-glass)",
              }}
            >
              <button
                ref={cycleBtnRefs.monthly}
                id="cycle-monthly"
                onClick={() => handleCycleChange("monthly")}
                style={{
                  ...toggleButtonBase,
                  background: "var(--gradient-primary)",
                  color: "white",
                  borderColor: "transparent",
                }}
                aria-pressed="true"
              >
                Monthly
              </button>
              <button
                ref={cycleBtnRefs.annual}
                id="cycle-annual"
                onClick={() => handleCycleChange("annual")}
                style={toggleButtonBase}
                aria-pressed="false"
              >
                Annual
                <span
                  style={{
                    marginLeft: "0.375rem",
                    fontSize: "0.65rem",
                    padding: "0.1rem 0.35rem",
                    background: "rgba(16,185,129,0.15)",
                    color: "#10b981",
                    borderRadius: "4px",
                    border: "1px solid rgba(16,185,129,0.3)",
                  }}
                >
                  −20%
                </span>
              </button>
            </div>

            {/* Currency selector */}
            <div
              role="group"
              aria-label="Currency"
              style={{
                display: "flex",
                gap: "0.375rem",
                background: "var(--color-glass)",
                padding: "0.25rem",
                borderRadius: "10px",
                border: "1px solid var(--color-border)",
                backdropFilter: "var(--blur-glass)",
              }}
            >
              {(["INR", "USD", "EUR"] as Currency[]).map((cur, idx) => (
                <button
                  key={cur}
                  ref={currencyBtnRefs[cur]}
                  id={`currency-${cur.toLowerCase()}`}
                  onClick={() => handleCurrencyChange(cur)}
                  style={{
                    ...toggleButtonBase,
                    ...(cur === "USD"
                      ? {
                          background: "rgba(99,102,241,0.2)",
                          color: "var(--color-primary-light)",
                          borderColor: "rgba(99,102,241,0.4)",
                        }
                      : {}),
                  }}
                  aria-pressed={cur === "USD" ? "true" : "false"}
                >
                  {cur === "INR" ? "₹ INR" : cur === "USD" ? "$ USD" : "€ EUR"}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Pricing cards */}
        <div
          className="gap-8"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            alignItems: "stretch",
          }}
        >
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.key}
              plan={plan}
              priceRef={priceRefs[plan.key]}
              savingsRef={savingsRefs[plan.key]}
            />
          ))}
        </div>

        {/* Enterprise note */}
        <p
          style={{
            textAlign: "center",
            marginTop: "2.5rem",
            fontSize: "0.875rem",
            color: "var(--color-muted)",
          }}
        >
          All plans include a 14-day free trial. No credit card required.{" "}
          <a
            href="#contact"
            style={{ color: "var(--color-primary-light)", textDecoration: "underline" }}
          >
            Talk to sales
          </a>{" "}
          for custom volume pricing.
        </p>
      </div>
    </section>
  );
}
