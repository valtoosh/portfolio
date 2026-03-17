"use client";

import { useEffect, useRef } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      onComplete();
      return;
    }

    const run = async () => {
      const { default: gsap } = await import("gsap");

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.inOut",
            onComplete,
          });
        },
      });

      // Letters already rendered, animate them in
      tl.fromTo(
        ".preloader-char",
        { y: 60, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
        }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: "power2.inOut" },
          "-=0.3"
        )
        .to({}, { duration: 0.6 });
    };

    run();
  }, [onComplete]);

  const letters = "RAJ SINGH".split("");

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
    >
      <div className="overflow-hidden flex">
        {letters.map((char, i) =>
          char === " " ? (
            <span key={i} className="preloader-char w-6 inline-block" />
          ) : (
            <span
              key={i}
              className="preloader-char font-[family-name:var(--font-cinzel)] text-[clamp(2.5rem,8vw,6rem)] font-black text-[#f5f0e8] tracking-[0.2em] leading-none"
            >
              {char}
            </span>
          )
        )}
      </div>
      <div
        ref={lineRef}
        className="mt-4 h-px w-64 bg-[#c9a84c] origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
