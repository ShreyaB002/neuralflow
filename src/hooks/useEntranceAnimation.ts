"use client";

import { useEffect, useRef } from "react";

export function useEntranceAnimation() {
  const containerRef = useRef<HTMLElement | HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // We look for elements with the 'animate-on-scroll' class inside the container
    const elements = Array.from(container.querySelectorAll(".animate-on-scroll")) as HTMLElement[];
    if (elements.length === 0) return;

    // Initially hide elements for the animation
    elements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Find the index to stagger
            const index = elements.indexOf(entry.target as HTMLElement);
            if (index > -1) {
              const delay = index * 100; // 100ms stagger
              
              // WAAPI native animation
              entry.target.animate(
                [
                  { opacity: 0, transform: "translateY(30px)" },
                  { opacity: 1, transform: "translateY(0)" }
                ],
                {
                  duration: 600,
                  delay: delay,
                  easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                  fill: "forwards"
                }
              );

              // Stop observing once animated
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return containerRef;
}
