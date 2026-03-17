"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGSAPContext(
  callback: (context: gsap.Context) => void,
  deps: React.DependencyList = []
) {
  const ctx = useRef<gsap.Context | null>(null);

  useEffect(() => {
    ctx.current = gsap.context(callback);
    return () => ctx.current?.revert();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  return ctx;
}

export function useScrollTrigger(
  callback: () => void,
  deps: React.DependencyList = []
) {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    callback();
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

export { gsap, ScrollTrigger };
