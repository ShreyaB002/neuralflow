"use client";

import type React from "react";
import { CubeSolidIcon } from "@/components/ui/Icons";

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "NeuralFlow cut our data pipeline build time from 3 weeks to 2 days. The AI suggestions are genuinely magical — it caught a schema drift issue before it ever hit production.",
    author: "Priya Nair",
    role: "Head of Data Engineering",
    company: "Razorpay",
    avatar: "PN",
    accentColor: "#6366f1",
  },
  {
    id: 2,
    quote:
      "We replaced five separate tools with NeuralFlow and saved $180K annually. The semantic search alone has transformed how our non-technical stakeholders interact with data.",
    author: "Marcus Chen",
    role: "VP of Analytics",
    company: "Stripe",
    avatar: "MC",
    accentColor: "#8b5cf6",
  },
  {
    id: 3,
    quote:
      "The governance features are enterprise-grade out of the box. Our security team signed off in record time. We went from contract to production in 11 days.",
    author: "Sophie Laurent",
    role: "Chief Data Officer",
    company: "BNP Paribas",
    avatar: "SL",
    accentColor: "#06b6d4",
  },
  {
    id: 4,
    quote:
      "NeuralFlow's predictive analytics surfaced a churn signal three weeks before we'd have caught it manually. That one insight saved us $2M in ARR.",
    author: "Arjun Mehta",
    role: "Founder & CTO",
    company: "Groww",
    avatar: "AM",
    accentColor: "#a78bfa",
  },
  {
    id: 5,
    quote:
      "I've evaluated every major data platform out there. NeuralFlow is the only one that actually feels like it was built for how modern teams work. It's outstanding.",
    author: "Rachel Torres",
    role: "Principal Data Architect",
    company: "Shopify",
    avatar: "RT",
    accentColor: "#22d3ee",
  },
];

const LOGO_COMPANIES = [
  "Razorpay", "Stripe", "Shopify", "BNP Paribas",
  "Groww", "Twilio", "Confluent", "Databricks",
  "Razorpay", "Stripe", "Shopify", "BNP Paribas",
  "Groww", "Twilio", "Confluent", "Databricks",
];

const STATS = [
  { value: "10M+", label: "Events processed daily", suffix: "" },
  { value: "500+", label: "Enterprise customers", suffix: "" },
  { value: "99.99%", label: "Uptime SLA", suffix: "" },
  { value: "$840M", label: "Customer value unlocked", suffix: "" },
];

export default function SocialProof() {
  return (
    <>
      {/* ── Trusted By Logos ── */}
      <section
        aria-label="Trusted by leading companies"
        style={{
          padding: "3rem 0",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          overflow: "hidden",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ marginBottom: "1.5rem" }}>
          <p
            style={{
              textAlign: "center",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--color-muted)",
            }}
          >
            Trusted by teams at
          </p>
        </div>
        <div style={{ overflow: "hidden", width: "100%" }}>
          <div className="marquee-track" aria-hidden="true">
            {LOGO_COMPANIES.map((company, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.625rem",
                  whiteSpace: "nowrap",
                  color: "var(--color-muted)",
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  fontFamily: "var(--font-display)",
                  letterSpacing: "-0.01em",
                  transition: "color 150ms ease-out",
                  cursor: "default",
                  padding: "0 1rem",
                }}
              >
                <CubeSolidIcon className="w-4 h-4" style={{ opacity: 0.5 }} />
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Row ── */}
      <section
        aria-label="Platform statistics"
        className="py-20"
        style={{ paddingBottom: "2rem" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "2rem",
              textAlign: "center",
            }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-card"
                style={{
                  padding: "1.75rem 1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.375rem",
                  alignItems: "center",
                }}
              >
                <span className="stat-number">{stat.value}</span>
                <span style={{ fontSize: "0.8125rem", color: "var(--color-muted)" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        aria-labelledby="testimonials-heading"
        style={{
          padding: "2rem 0 var(--section-padding)",
          overflow: "hidden",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ marginBottom: "3rem" }}>
          <header style={{ textAlign: "center" }}>
            <p className="section-label" style={{ marginBottom: "1rem" }}>
              Customer Stories
            </p>
            <h2
              id="testimonials-heading"
              className="display-lg"
              style={{ marginBottom: "1rem" }}
            >
              Loved by data teams{" "}
              <span className="gradient-text">worldwide</span>
            </h2>
          </header>
        </div>

        {/* Horizontal scroll testimonials */}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            padding: "0.5rem clamp(1rem, 4vw, 2.5rem) 2rem",
            overflowX: "auto",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            scrollSnapType: "x mandatory",
          }}
          role="list"
          aria-label="Customer testimonials"
        >
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="testimonial-card glass-card"
              role="listitem"
              style={{
                scrollSnapAlign: "start",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Quote mark */}
              <div
                aria-hidden="true"
                style={{
                  fontSize: "4rem",
                  lineHeight: 0.8,
                  color: t.accentColor,
                  opacity: 0.25,
                  fontFamily: "Georgia, serif",
                  position: "absolute",
                  top: "0.75rem",
                  right: "1.25rem",
                }}
              >
                "
              </div>

              {/* Stars */}
              <div aria-label="5 stars" style={{ display: "flex", gap: "0.25rem" }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={t.accentColor}
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote
                style={{
                  fontSize: "0.9rem",
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                  flex: 1,
                }}
              >
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <footer style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                <div
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "50%",
                    background: `${t.accentColor}22`,
                    border: `2px solid ${t.accentColor}44`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: t.accentColor,
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "var(--color-heading)",
                    }}
                  >
                    {t.author}
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>
                    {t.role} · {t.company}
                  </p>
                </div>
              </footer>

              {/* Accent glow */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-30px",
                  left: "-30px",
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: t.accentColor,
                  filter: "blur(50px)",
                  opacity: 0.06,
                  pointerEvents: "none",
                }}
              />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
