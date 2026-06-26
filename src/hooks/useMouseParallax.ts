"use client";

import { useEffect, useRef } from "react";

export interface MousePosition {
  x: number; // -1 to 1
  y: number; // -1 to 1
}

export function useMouseParallax(strength = 0.05): React.MutableRefObject<MousePosition> {
  const pos = useRef<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      pos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return pos;
}
