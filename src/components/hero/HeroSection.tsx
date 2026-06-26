"use client";

import dynamic from "next/dynamic";
import { SparklesIcon, ArrowPathIcon } from "@/components/ui/Icons";

// Critical: dynamic import SSR=false to prevent TTI blocking
const NeuralCanvas = dynamic(() => import("./NeuralCanvas"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 60%)",
      }}
    />
  ),
});

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero — NeuralFlow AI Platform Introduction"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        paddingTop: "5rem",
      }}
    >
      {/* 3D Canvas background */}
      <div className="hero-canvas-wrapper" aria-hidden="true">
        <NeuralCanvas />
      </div>

      {/* Radial gradient overlay */}
      <div className="hero-gradient-top" aria-hidden="true" />

      {/* Bottom fade to next section */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "200px",
          background:
            "linear-gradient(to bottom, transparent, var(--color-bg))",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Hero Content */}
      <div className="hero-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ textAlign: "center", zIndex: 10 }}>
        {/* Label */}
        <div className="fade-in fade-in-delay-1" style={{ marginBottom: "1.5rem" }}>
          <span className="badge badge-primary" style={{ fontSize: "0.8rem" }}>
            <SparklesIcon className="w-3.5 h-3.5" />
            Powered by Neural Intelligence
          </span>
        </div>

        {/* Headline */}
        <h1
          className="display-xl fade-in fade-in-delay-2"
          style={{ marginBottom: "1.5rem", maxWidth: "900px", margin: "0 auto 1.5rem" }}
        >
          Your Data,{" "}
          <span className="gradient-text">Intelligently</span>
          <br />
          <span className="gradient-text-accent">Automated</span>
        </h1>

        {/* Subheadline */}
        <p
          className="fade-in fade-in-delay-3"
          style={{
            fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
            color: "var(--color-text-secondary)",
            maxWidth: "640px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.7,
          }}
        >
          NeuralFlow connects your entire data ecosystem — ingesting, transforming,
          and acting on signals in real-time with AI pipelines that never sleep.
        </p>

        {/* CTA Row */}
        <div
          className="fade-in fade-in-delay-4"
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a href="#pricing" className="btn-primary" id="hero-cta-primary">
            Start Free Trial
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#features" className="btn-secondary" id="hero-cta-secondary">
            <ArrowPathIcon className="w-4 h-4" />
            See How It Works
          </a>
        </div>

        {/* Trust indicators */}
        <div
          className="fade-in fade-in-delay-4"
          style={{
            marginTop: "3rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          {[
            { value: "10M+", label: "Events processed daily" },
            { value: "99.99%", label: "Uptime SLA" },
            { value: "3.2×", label: "Faster decisions" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.25rem",
              }}
            >
              <span
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  fontFamily: "var(--font-display)",
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--color-muted)",
                  letterSpacing: "0.05em",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="scroll-indicator fade-in fade-in-delay-4"
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
