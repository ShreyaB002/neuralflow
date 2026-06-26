"use client";

import type React from "react";
import { CubeSolidIcon } from "@/components/ui/Icons";

const FOOTER_LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Resources: ["Documentation", "API Reference", "Community", "Support", "Security"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR", "SOC 2"],
};

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: "1px solid var(--color-border)",
        padding: "4rem 0 2rem",
        position: "relative",
      }}
    >
      {/* Glow background */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "300px",
          background: "radial-gradient(ellipse at center top, rgba(99,102,241,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top: Logo + Newsletter */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "2rem",
            alignItems: "start",
            marginBottom: "3.5rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: "380px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1rem" }}>
              <div
                style={{
                  width: "2rem",
                  height: "2rem",
                  borderRadius: "8px",
                  background: "var(--gradient-primary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CubeSolidIcon className="w-4 h-4" style={{ color: "white" }} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "1.125rem",
                  color: "var(--color-heading)",
                  letterSpacing: "-0.03em",
                }}
              >
                NeuralFlow AI
              </span>
            </div>
            <p style={{ fontSize: "0.875rem", color: "var(--color-muted)", lineHeight: 1.7 }}>
              The next-generation AI-driven data automation platform. Build, connect, and automate
              your entire data ecosystem at the speed of thought.
            </p>
          </div>

          {/* Social links */}
          <div style={{ display: "flex", gap: "0.75rem", paddingTop: "0.25rem" }}>
            {[
              { label: "Twitter / X", icon: "𝕏" },
              { label: "LinkedIn", icon: "in" },
              { label: "GitHub", icon: "GH" },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                style={{
                  width: "2.25rem",
                  height: "2.25rem",
                  borderRadius: "8px",
                  background: "var(--color-glass)",
                  border: "1px solid var(--color-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-muted)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  transition: "border-color 150ms ease-out, color 150ms ease-out, background 150ms ease-out",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--color-border-hover)";
                  el.style.color = "var(--color-text)";
                  el.style.background = "var(--color-glass-hover)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--color-border)";
                  el.style.color = "var(--color-muted)";
                  el.style.background = "var(--color-glass)";
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links grid */}
        <nav aria-label="Footer navigation">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "2rem",
              marginBottom: "3rem",
            }}
          >
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-text)",
                    marginBottom: "1rem",
                  }}
                >
                  {category}
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        style={{
                          fontSize: "0.875rem",
                          color: "var(--color-muted)",
                          textDecoration: "none",
                          transition: "color 150ms ease-out",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-muted)";
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {/* Bottom bar */}
        <div className="section-divider" />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
            paddingTop: "1.5rem",
          }}
        >
          <p style={{ fontSize: "0.8125rem", color: "var(--color-muted)" }}>
            © {new Date().getFullYear()} NeuralFlow AI, Inc. All rights reserved.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#10b981",
                boxShadow: "0 0 6px #10b981",
                animation: "pulse 2s ease-in-out infinite",
              }}
            />
            <span style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.3); }
        }
      `}</style>
    </footer>
  );
}
