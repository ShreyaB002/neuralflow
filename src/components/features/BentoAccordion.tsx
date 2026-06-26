"use client";

import { useRef, useEffect, useState } from "react";
import {
  ArrowTrendingUpIcon,
  ChartPieIcon,
  Cog8ToothIcon,
  CubeSolidIcon,
  LinkSolidIcon,
  SearchIcon,
  ChevronDownIcon,
  ArrowPathIcon,
} from "@/components/ui/Icons";
import { useEntranceAnimation } from "@/hooks/useEntranceAnimation";

// ─────────────────────────────────────────────
// Feature data
// ─────────────────────────────────────────────
const FEATURES = [
  {
    id: "pipeline",
    title: "AI Pipeline Builder",
    tagline: "Visual. Powerful. Real-time.",
    description:
      "Construct complex multi-step data pipelines with a drag-and-drop canvas. NeuralFlow's AI suggests optimal transformations and flags bottlenecks before they reach production.",
    icon: ArrowPathIcon,
    accent: "#6366f1",
    bentoClass: "bento-col-7",
    rows: 2,
    metric: { value: "10×", label: "Faster pipeline builds" },
  },
  {
    id: "analytics",
    title: "Predictive Analytics",
    tagline: "See the future of your data.",
    description:
      "Neural models trained on your historical data surface anomalies, predict trends, and deliver actionable insights — no data scientist required.",
    icon: ArrowTrendingUpIcon,
    accent: "#8b5cf6",
    bentoClass: "bento-col-5",
    rows: 1,
    metric: { value: "94%", label: "Prediction accuracy" },
  },
  {
    id: "integrations",
    title: "500+ Integrations",
    tagline: "Connect everything.",
    description:
      "Plug into your entire stack in minutes. Salesforce, Snowflake, BigQuery, Kafka, Stripe — pre-built connectors with zero-code setup.",
    icon: LinkSolidIcon,
    accent: "#06b6d4",
    bentoClass: "bento-col-5",
    rows: 1,
    metric: { value: "500+", label: "Ready-made connectors" },
  },
  {
    id: "search",
    title: "Semantic Data Search",
    tagline: "Ask. Don't query.",
    description:
      "NeuralFlow's LLM-powered search layer lets non-technical stakeholders query petabytes of data in plain language and get instant, chart-ready responses.",
    icon: SearchIcon,
    accent: "#a78bfa",
    bentoClass: "bento-col-4",
    rows: 1,
    metric: null,
  },
  {
    id: "orchestration",
    title: "Intelligent Orchestration",
    tagline: "Autopilot for your data ops.",
    description:
      "Automatic retry logic, dynamic resource scaling, and ML-based scheduling ensure your critical jobs always run on time — even under load.",
    icon: Cog8ToothIcon,
    accent: "#22d3ee",
    bentoClass: "bento-col-4",
    rows: 1,
    metric: null,
  },
  {
    id: "governance",
    title: "Data Governance",
    tagline: "Secure. Compliant. Auditable.",
    description:
      "End-to-end lineage tracking, role-based access control, and automated compliance reports for SOC 2, GDPR, and HIPAA — built-in, not bolted on.",
    icon: ChartPieIcon,
    accent: "#6366f1",
    bentoClass: "bento-col-8",
    rows: 1,
    metric: { value: "100%", label: "Audit coverage" },
  },
] as const;

// ─────────────────────────────────────────────
// Single bento card
// ─────────────────────────────────────────────
interface BentoCardProps {
  feature: (typeof FEATURES)[number];
  index: number;
  onHover: (index: number) => void;
  onLeave: () => void;
}

function BentoCard({ feature, index, onHover, onLeave }: BentoCardProps) {
  const Icon = feature.icon;
  const rowSpan = (feature as { rows?: number }).rows ?? 1;

  return (
    <article
      className={`bento-card glass-card ${feature.bentoClass} animate-on-scroll bg-[#114C5A] bg-opacity-50 backdrop-blur-lg border border-[#D9E8E2]/10`}
      style={{
        gridRow: `span ${rowSpan}`,
        padding: "1.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        height: "100%",
        minHeight: rowSpan > 1 ? "380px" : "180px",
      }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={onLeave}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div
          className="icon-wrapper icon-wrapper-lg"
          style={{ background: `${feature.accent}1f`, color: feature.accent }}
        >
          <Icon className="w-6 h-6" />
        </div>
        {feature.metric && (
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                fontFamily: "var(--font-display)",
                color: feature.accent,
                lineHeight: 1,
              }}
            >
              {feature.metric.value}
            </div>
            <div style={{ fontSize: "0.7rem", color: "var(--color-muted)", marginTop: "0.2rem" }}>
              {feature.metric.label}
            </div>
          </div>
        )}
      </div>

      <div style={{ flex: 1 }}>
        <p
          style={{
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: feature.accent,
            marginBottom: "0.4rem",
          }}
        >
          {feature.tagline}
        </p>
        <h3
          style={{
            fontSize: rowSpan > 1 ? "1.375rem" : "1.0625rem",
            fontWeight: 700,
            color: "var(--color-heading)",
            marginBottom: "0.75rem",
          }}
        >
          {feature.title}
        </h3>
        <p style={{ fontSize: "0.875rem", color: "var(--color-text-secondary)", lineHeight: 1.65 }}>
          {feature.description}
        </p>
      </div>

      {/* Decorative glow dot */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-20px",
          right: "-20px",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: feature.accent,
          filter: "blur(40px)",
          opacity: 0.08,
          pointerEvents: "none",
        }}
      />
    </article>
  );
}

// ─────────────────────────────────────────────
// Single accordion item (mobile)
// ─────────────────────────────────────────────
interface AccordionItemProps {
  feature: (typeof FEATURES)[number];
  index: number;
  isOpen: boolean;
  onToggle: (index: number) => void;
}

function AccordionItem({ feature, index, isOpen, onToggle }: AccordionItemProps) {
  const Icon = feature.icon;
  const bodyRef = useRef<HTMLDivElement>(null);

  // WAAPI animation: 350ms ease-in-out (structural reflow)
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;

    if (isOpen) {
      const targetHeight = body.scrollHeight;
      body.animate(
        [
          { maxHeight: "0px", opacity: 0 },
          { maxHeight: `${targetHeight}px`, opacity: 1 },
        ],
        { duration: 350, easing: "ease-in-out", fill: "forwards" }
      );
    } else {
      const currentHeight = body.scrollHeight;
      body.animate(
        [
          { maxHeight: `${currentHeight}px`, opacity: 1 },
          { maxHeight: "0px", opacity: 0 },
        ],
        { duration: 350, easing: "ease-in-out", fill: "forwards" }
      );
    }
  }, [isOpen]);

  return (
    <div className="accordion-item animate-on-scroll bg-[#114C5A] bg-opacity-50 backdrop-blur-lg border border-[#D9E8E2]/10" role="listitem">
      <button
        id={`accordion-trigger-${index}`}
        className={`accordion-trigger${isOpen ? " active" : ""}`}
        aria-expanded={isOpen}
        aria-controls={`accordion-body-${index}`}
        onClick={() => onToggle(index)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
          <div
            className="icon-wrapper"
            style={{ background: `${feature.accent}1f`, color: feature.accent }}
          >
            <Icon className="w-4 h-4" />
          </div>
          <span>{feature.title}</span>
        </div>
        <ChevronDownIcon className="accordion-chevron w-4 h-4" />
      </button>

      <div
        id={`accordion-body-${index}`}
        ref={bodyRef}
        className="accordion-body"
        role="region"
        aria-labelledby={`accordion-trigger-${index}`}
      >
        <div className="accordion-body-inner">
          <p
            style={{
              fontSize: "0.875rem",
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              marginBottom: feature.metric ? "1rem" : 0,
            }}
          >
            {feature.description}
          </p>
          {feature.metric && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.4rem 0.875rem",
                background: `${feature.accent}14`,
                borderRadius: "6px",
                border: `1px solid ${feature.accent}33`,
              }}
            >
              <span style={{ fontSize: "1.125rem", fontWeight: 800, color: feature.accent }}>
                {feature.metric.value}
              </span>
              <span style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>
                {feature.metric.label}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Main BentoAccordion component
// ─────────────────────────────────────────────
export default function BentoAccordion() {
  const containerRef = useEntranceAnimation();
  
  // Track hovered bento card index (mutable ref — no re-render)
  const activeHoveredIndexRef = useRef<number>(-1);

  // Accordion open state — needs re-render to update UI
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number>(-1);

  // Track whether we are currently in mobile view (mutable ref)
  const isMobileRef = useRef<boolean>(false);

  const handleBentoHover = (index: number) => {
    activeHoveredIndexRef.current = index;
  };

  const handleBentoLeave = () => {
    // Keep the last hovered index for resize tracking
  };

  const handleAccordionToggle = (index: number) => {
    setOpenAccordionIndex((prev) => (prev === index ? -1 : index));
  };

  // Resize observer: track breakpoint crossing and open corresponding accordion
  useEffect(() => {
    const BREAKPOINT = 768;

    const checkBreakpoint = () => {
      const nowMobile = window.innerWidth <= BREAKPOINT;

      // Transition from desktop → mobile
      if (nowMobile && !isMobileRef.current) {
        isMobileRef.current = true;
        const idx = activeHoveredIndexRef.current;
        if (idx >= 0) {
          // Programmatically open the accordion that was hovered on desktop
          setOpenAccordionIndex(idx);
        }
      }

      // Transition from mobile → desktop
      if (!nowMobile && isMobileRef.current) {
        isMobileRef.current = false;
        setOpenAccordionIndex(-1);
      }
    };

    // Initial check
    isMobileRef.current = window.innerWidth <= BREAKPOINT;

    const resizeObserver = new ResizeObserver(checkBreakpoint);
    resizeObserver.observe(document.documentElement);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef as React.RefObject<HTMLDivElement>}>
        {/* Section header */}
        <header style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label fade-in" style={{ marginBottom: "1rem" }}>
            Platform Capabilities
          </p>
          <h2
            id="features-heading"
            className="display-lg fade-in"
            style={{ marginBottom: "1rem" }}
          >
            Everything your data team{" "}
            <span className="gradient-text">ever wanted</span>
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--color-text-secondary)",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Six pillars of AI-native data infrastructure, engineered to work
            together as a cohesive, scalable system.
          </p>
        </header>

        {/* Desktop: Bento Grid */}
        <div className="bento-grid gap-8" role="list" aria-label="Feature grid">
          {FEATURES.map((feature, index) => (
            <BentoCard
              key={feature.id}
              feature={feature}
              index={index}
              onHover={handleBentoHover}
              onLeave={handleBentoLeave}
            />
          ))}
        </div>

        {/* Mobile: Accordion */}
        <div className="accordion-list" role="list" aria-label="Feature list">
          {FEATURES.map((feature, index) => (
            <AccordionItem
              key={feature.id}
              feature={feature}
              index={index}
              isOpen={openAccordionIndex === index}
              onToggle={handleAccordionToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
