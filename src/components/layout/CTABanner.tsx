"use client";

import { SparklesIcon, ArrowTrendingUpIcon } from "@/components/ui/Icons";

export default function CTABanner() {
  return (
    <section
      aria-labelledby="cta-heading"
      style={{
        padding: "var(--section-padding) 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "10%",
          transform: "translateY(-50%)",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "var(--color-primary)",
          filter: "blur(120px)",
          opacity: 0.08,
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          right: "10%",
          transform: "translateY(-50%)",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "var(--color-accent)",
          filter: "blur(100px)",
          opacity: 0.07,
          pointerEvents: "none",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(139,92,246,0.07) 50%, rgba(6,182,212,0.07) 100%)",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: "var(--radius-xl)",
            padding: "clamp(2.5rem, 6vw, 5rem) clamp(1.5rem, 4vw, 4rem)",
            textAlign: "center",
            backdropFilter: "var(--blur-glass)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Inner shimmer border */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              background: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, transparent 50%, rgba(6,182,212,0.1) 100%)",
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", zIndex: 1 }}>
            <span className="badge badge-accent" style={{ marginBottom: "1.5rem", display: "inline-flex" }}>
              <SparklesIcon className="w-3.5 h-3.5" />
              Start automating in minutes
            </span>

            <h2
              id="cta-heading"
              className="display-lg"
              style={{ marginBottom: "1.25rem" }}
            >
              Ready to transform your{" "}
              <span className="gradient-text">data operations?</span>
            </h2>

            <p
              style={{
                fontSize: "1.0625rem",
                color: "var(--color-text-secondary)",
                maxWidth: "540px",
                margin: "0 auto 2.5rem",
                lineHeight: 1.7,
              }}
            >
              Join 500+ leading companies using NeuralFlow to build smarter,
              faster, and more resilient data ecosystems. No credit card required.
            </p>

            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a href="#pricing" className="btn-primary" id="cta-banner-primary" style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}>
                <ArrowTrendingUpIcon className="w-5 h-5" />
                Start 14-Day Free Trial
              </a>
              <a href="#features" className="btn-secondary" id="cta-banner-secondary" style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}>
                Watch Demo
              </a>
            </div>

            <p
              style={{
                marginTop: "1.5rem",
                fontSize: "0.8125rem",
                color: "var(--color-muted)",
              }}
            >
              ✦ Free forever plan available &nbsp;·&nbsp; No credit card &nbsp;·&nbsp; Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
