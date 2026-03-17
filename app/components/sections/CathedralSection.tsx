"use client";

import { useEffect, useRef } from "react";
import Particles from "../ui/Particles";

export default function CathedralSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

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
        // Subtle zoom on background
        gsap.fromTo(
          bgRef.current,
          { scale: 1 },
          {
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 2,
            },
          }
        );

        // Content fade in
        gsap.fromTo(
          ".cathedral-content",
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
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
      id="contact"
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/scene2.png"
          alt="A knight in a ruined cathedral"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#050505]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
      </div>

      {/* Floating embers */}
      <Particles count={15} />

      {/* Content */}
      <div className="cathedral-content relative z-10 text-center px-6">
        <p className="section-label mb-8 block">Seek the Wanderer</p>

        <h2
          className="font-[family-name:var(--font-cinzel)] font-black text-[#f5f0e8] leading-none mb-12"
          style={{ fontSize: "clamp(3rem, 10vw, 8rem)" }}
        >
          Let&apos;s<br />
          <span className="text-[#c9a84c]">Build</span>
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <a
            href="mailto:singhraj090604@gmail.com"
            className="font-[family-name:var(--font-cinzel)] text-sm tracking-[0.3em] uppercase text-[#f5f0e8] hover:text-[#c9a84c] transition-colors duration-300 border-b border-[#f5f0e8]/30 hover:border-[#c9a84c] pb-1"
          >
            singhraj090604@gmail.com
          </a>

          <span className="hidden sm:block w-1 h-1 rounded-full bg-[#c9a84c33]" />

          <a
            href="https://github.com/valtoosh"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-cinzel)] text-sm tracking-[0.3em] uppercase text-[#f5f0e8] hover:text-[#c9a84c] transition-colors duration-300 border-b border-[#f5f0e8]/30 hover:border-[#c9a84c] pb-1"
          >
            github.com/valtoosh
          </a>
        </div>
      </div>
    </section>
  );
}
