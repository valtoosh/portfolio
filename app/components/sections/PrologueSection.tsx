"use client";

import { useEffect, useRef } from "react";

const stats = [
  { value: "29,852+", label: "conversations analyzed" },
  { value: "84%", label: "gas reduction achieved" },
  { value: "5", label: "Solana programs deployed" },
];

export default function PrologueSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
        // Text lines reveal
        gsap.fromTo(
          ".prologue-line",
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
          }
        );

        // Avatar
        gsap.fromTo(
          ".prologue-avatar",
          { x: 30, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".prologue-avatar",
              start: "top 80%",
            },
          }
        );

        // Stats
        gsap.fromTo(
          ".stat-item",
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".stats-container",
              start: "top 75%",
            },
          }
        );

        // Gold line
        gsap.fromTo(
          ".prologue-line-divider",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
          }
        );
      }, sectionRef);
    };

    init();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 px-6 max-w-7xl mx-auto"
    >
      {/* Section label */}
      <p className="section-label mb-16 prologue-line">The Wanderer</p>

      {/* Divider */}
      <div
        className="prologue-line-divider gold-line mb-16 origin-left"
        style={{ width: "6rem" }}
      />

      <div className="grid md:grid-cols-2 gap-16 lg:gap-32">
        {/* Bio */}
        <div className="space-y-6">
          {[
            "From the towers of BITS Pilani to the trading floors of Dubai — a builder who speaks in code and ships in silence.",
            "Founding Engineer at Krexa, forging programmable credit for the agent economy on Solana. Researcher of zero-knowledge dark arts.",
            "Architect of systems that move value without permission or intermediary. The code enforces what courts cannot.",
          ].map((line, i) => (
            <p
              key={i}
              className="prologue-line text-[#f5f0e8] text-lg leading-relaxed font-light"
            >
              {line}
            </p>
          ))}

          <div className="prologue-line pt-4">
            <a
              href="https://github.com/valtoosh"
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.3em] uppercase text-[#c9a84c] hover:text-[#f5f0e8] transition-colors duration-300 border-b border-[#c9a84c33] hover:border-[#f5f0e8] pb-1"
            >
              github.com/valtoosh →
            </a>
          </div>
        </div>

        {/* Avatar + Stats */}
        <div className="space-y-12 self-start">
          {/* Avatar */}
          <div className="prologue-avatar overflow-hidden" style={{ maxWidth: "280px" }}>
            <div className="relative group">
              <img
                src="/avatar.png"
                alt="The Wanderer"
                className="w-full h-auto object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700"
                style={{ border: "1px solid rgba(201,168,76,0.2)" }}
              />
              <div className="absolute inset-0 border border-[#c9a84c33] group-hover:border-[#c9a84c66] transition-colors duration-500" />
            </div>
          </div>

          {/* Stats */}
          <div className="stats-container grid grid-cols-1 gap-10">
            {stats.map((stat, i) => (
              <div key={i} className="stat-item border-l border-[#c9a84c33] pl-6">
                <p
                  className="font-[family-name:var(--font-cinzel)] font-bold text-[#c9a84c] leading-none"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
                >
                  {stat.value}
                </p>
                <p className="text-[#8a8a8a] text-sm mt-2 tracking-wider uppercase font-[family-name:var(--font-cinzel)] text-[0.65rem]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
