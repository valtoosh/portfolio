"use client";

import { useState, useEffect } from "react";

export function useScrollDirection() {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const update = () => {
      const current = window.scrollY;
      setDirection(current > lastScrollY ? "down" : "up");
      setScrollY(current);
      lastScrollY = current;
    };

    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return { direction, scrollY };
}
