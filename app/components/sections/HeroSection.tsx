"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Particles from "../ui/Particles";

// Uppercase letters only — fits the Cinzel display font
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Slow, per-character decrypt animation.
 * Each letter independently cycles through random glyphs in-place
 * before settling on its target — staggered left-to-right.
 */
function useDecrypt(
  from: string,
  to: string,
  {
    /** ms before first transition starts */
    initialDelay = 3000,
    /** ms the resolved text holds before next transition */
    holdDuration = 5000,
    /** ms each character spends cycling before it resolves */
    charCycleDuration = 900,
    /** ms between each character starting to cycle (left→right stagger) */
    stagger = 180,
    /** ms between glyph changes per character while cycling */
    flickInterval = 70,
  } = {}
) {
  const [text, setText] = useState(from);
  const intervalsRef = useRef<NodeJS.Timeout[]>([]);
  const mainTimerRef = useRef<NodeJS.Timeout>(undefined);

  const clearAllIntervals = useCallback(() => {
    intervalsRef.current.forEach(clearInterval);
    intervalsRef.current = [];
  }, []);

  const transition = useCallback(
    (source: string, target: string, onDone: () => void) => {
      const len = Math.max(source.length, target.length);
      const padTarget = target.padEnd(len);
      // Start from current display — each position shows source char
      const display = source.padEnd(len).split("");
      const resolved = new Array(len).fill(false);

      // For each character position, start cycling after a stagger delay
      for (let i = 0; i < len; i++) {
        const charDelay = i * stagger;

        // After stagger delay, this character starts cycling
        const startTimer = setTimeout(() => {
          // If target is a space, resolve immediately
          if (padTarget[i] === " ") {
            resolved[i] = true;
            display[i] = " ";
            setText(display.join("").trimEnd());
            // Check if all done
            if (resolved.every(Boolean)) onDone();
            return;
          }

          // Start cycling this character through random glyphs
          const cycleTimer = setInterval(() => {
            display[i] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            setText(display.join("").trimEnd());
          }, flickInterval);

          intervalsRef.current.push(cycleTimer);

          // After charCycleDuration, resolve this character to its target
          const resolveTimer = setTimeout(() => {
            clearInterval(cycleTimer);
            resolved[i] = true;
            display[i] = padTarget[i];
            setText(display.join("").trimEnd());

            // Check if all characters resolved
            if (resolved.every(Boolean)) {
              setText(target);
              onDone();
            }
          }, charCycleDuration);

          intervalsRef.current.push(resolveTimer as unknown as NodeJS.Timeout);
        }, charDelay);

        intervalsRef.current.push(startTimer as unknown as NodeJS.Timeout);
      }
    },
    [stagger, charCycleDuration, flickInterval]
  );

  useEffect(() => {
    let current = 0;
    const names = [from, to];

    const cycle = () => {
      clearAllIntervals();
      const next = (current + 1) % names.length;
      transition(names[current], names[next], () => {
        current = next;
        mainTimerRef.current = setTimeout(cycle, holdDuration);
      });
    };

    mainTimerRef.current = setTimeout(cycle, initialDelay);

    return () => {
      clearAllIntervals();
      clearTimeout(mainTimerRef.current);
    };
  }, [from, to, initialDelay, holdDuration, transition, clearAllIntervals]);

  return text;
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const displayName = useDecrypt("RAJ SINGH", "VALTOOSH", {
    initialDelay: 4000,
    holdDuration: 6000,
    charCycleDuration: 1600,
    stagger: 300,
    flickInterval: 120,
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any;

    const init = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Initial reveal
        gsap.fromTo(
          nameRef.current,
          { y: 80, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.2, ease: "power3.out", delay: 0.2 }
        );
        gsap.fromTo(
          subtitleRef.current,
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, ease: "power2.out", delay: 0.8 }
        );
        gsap.fromTo(
          scrollHintRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1, ease: "power2.out", delay: 1.2 }
        );

        // Scroll: name fades, bg parallax
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        tl.to(nameRef.current, { y: -60, autoAlpha: 0, ease: "none" }, 0)
          .to(subtitleRef.current, { y: -60, autoAlpha: 0, ease: "none" }, 0)
          .to(bgRef.current, { y: "20%", ease: "none" }, 0);
      });
    };

    init();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden flex flex-col items-center"
      style={{ paddingTop: "12vh" }}
    >
      {/* Background image with parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{ top: "-10%", height: "120%" }}
      >
        <img
          src="/scene1.png"
          alt="A warrior overlooking a medieval kingdom"
          className="w-full h-full object-cover object-center"
          style={{ objectPosition: "60% center" }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]" />
      </div>

      {/* Floating embers */}
      <Particles count={20} />

      {/* Name — single line, decrypts between RAJ SINGH ↔ VALTOOSH */}
      <div className="relative z-10 text-center select-none">
        <div className="overflow-hidden">
          <span
            ref={nameRef}
            className="block font-[family-name:var(--font-cinzel)] font-black text-[#f5f0e8] leading-none tracking-tight will-change-transform whitespace-nowrap"
            style={{
              fontSize: "clamp(3.5rem, 12vw, 11rem)",
              fontVariantNumeric: "tabular-nums",
              fontFeatureSettings: '"tnum"',
            }}
          >
            {displayName}
          </span>
        </div>

        <div ref={subtitleRef} className="mt-6 will-change-transform">
          <p className="font-[family-name:var(--font-cinzel)] text-[#c9a84c] tracking-[0.35em] text-xs uppercase">
            Founding Engineer &nbsp;·&nbsp; Builder of kingdoms on-chain
          </p>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-[#8a8a8a]">
          Descend
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[#c9a84c] to-transparent animate-pulse" />
      </div>
    </section>
  );
}
