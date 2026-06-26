"use client";

import type React from "react";
import { useEffect, useRef } from "react";
import { CubeSolidIcon, SearchIcon, XMarkIcon } from "@/components/ui/Icons";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const isMenuOpenRef = useRef(false);

  // Scroll-driven glassmorphism enhancement — 300ms ease-in-out
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const handleScroll = () => {
      if (window.scrollY > 60) {
        nav.style.background = "rgba(5, 8, 20, 0.88)";
        nav.style.borderBottomColor = "var(--color-border)";
        nav.style.backdropFilter = "blur(20px)";
        nav.style.boxShadow = "0 4px 32px rgba(0,0,0,0.4)";
      } else {
        nav.style.background = "transparent";
        nav.style.borderBottomColor = "transparent";
        nav.style.backdropFilter = "none";
        nav.style.boxShadow = "none";
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile menu toggle — WAAPI 300ms ease-in-out
  const toggleMenu = () => {
    const menu = mobileMenuRef.current;
    const btn = hamburgerRef.current;
    if (!menu || !btn) return;

    isMenuOpenRef.current = !isMenuOpenRef.current;
    const open = isMenuOpenRef.current;

    btn.setAttribute("aria-expanded", String(open));

    if (open) {
      menu.style.display = "flex";
      menu.animate(
        [
          { opacity: 0, transform: "translateY(-8px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 300, easing: "ease-in-out", fill: "forwards" }
      );
    } else {
      const anim = menu.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-8px)" },
        ],
        { duration: 300, easing: "ease-in-out", fill: "forwards" }
      );
      anim.onfinish = () => {
        menu.style.display = "none";
      };
    }
  };

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Docs", href: "#docs" },
  ];

  const linkStyle: React.CSSProperties = {
    color: "var(--color-text-secondary)",
    textDecoration: "none",
    fontSize: "0.9rem",
    fontWeight: 500,
    padding: "0.375rem 0.625rem",
    borderRadius: "6px",
    transition: "color 150ms ease-out, background 150ms ease-out",
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
      }}
    >
      <nav
        ref={navRef}
        role="navigation"
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "4rem",
          background: "transparent",
          borderBottom: "1px solid transparent",
          transition: "background 300ms ease-in-out, border-color 300ms ease-in-out, box-shadow 300ms ease-in-out, backdrop-filter 300ms ease-in-out",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          aria-label="NeuralFlow AI home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.625rem",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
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
            NeuralFlow
          </span>
        </a>

        {/* Desktop nav links */}
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "0.25rem",
            alignItems: "center",
          }}
          className="hidden-mobile"
          role="list"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                style={linkStyle}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text)";
                  (e.currentTarget as HTMLAnchorElement).style.background = "var(--color-glass)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text-secondary)";
                  (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA row */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          className="hidden-mobile"
        >
          <a
            href="#login"
            style={{
              ...linkStyle,
              padding: "0.4rem 0.875rem",
              color: "var(--color-text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "0.375rem",
            }}
          >
            <SearchIcon className="w-3.5 h-3.5" />
            Log in
          </a>
          <a href="#pricing" className="btn-primary" style={{ padding: "0.5rem 1.25rem" }}>
            Get Started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={hamburgerRef}
          id="mobile-menu-btn"
          className="show-mobile"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--color-text)",
            padding: "0.5rem",
            display: "none",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="21" y2="17" />
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        role="menu"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{
          display: "none",
          flexDirection: "column",
          gap: "0.25rem",
          paddingBottom: "1.5rem",
          background: "rgba(5, 8, 20, 0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            role="menuitem"
            onClick={toggleMenu}
            style={{
              color: "var(--color-text-secondary)",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: 500,
              padding: "0.75rem 0.5rem",
              borderBottom: "1px solid var(--color-border)",
              transition: "color 150ms ease-out",
            }}
          >
            {link.label}
          </a>
        ))}
        <div style={{ paddingTop: "0.75rem" }}>
          <a href="#pricing" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            Get Started Free
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
