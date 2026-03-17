"use client";

import { useEffect, useRef } from "react";
import { skills } from "../../data";

export default function ArsenalSection() {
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
        gsap.fromTo(
          ".arsenal-header",
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
          }
        );

        gsap.fromTo(
          ".skill-col",
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".skills-grid",
              start: "top 75%",
            },
          }
        );

        gsap.fromTo(
          ".skill-item",
          { x: -10, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: "power1.out",
            scrollTrigger: {
              trigger: ".skills-grid",
              start: "top 65%",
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
      id="arsenal"
      ref={sectionRef}
      className="py-32 px-6 bg-[#0a0a0a]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="arsenal-header mb-20">
          <p className="section-label mb-4">The Arsenal</p>
          <h2
            className="font-[family-name:var(--font-cinzel)] font-bold text-[#f5f0e8] leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Weapons<br />
            <span className="text-[#c9a84c]">Wielded</span>
          </h2>
        </div>

        <div className="skills-grid grid md:grid-cols-3 gap-12 lg:gap-20">
          {Object.entries(skills).map(([category, items], ci) => (
            <div key={category} className="skill-col">
              <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-[#c9a84c] mb-6">
                {category}
              </p>
              <div className="space-y-3">
                {items.map((skill, si) => (
                  <div
                    key={si}
                    className="skill-item group flex items-center gap-3 cursor-default"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#c9a84c33] group-hover:bg-[#c9a84c] transition-colors duration-300 flex-shrink-0" />
                    <span className="text-[#8a8a8a] group-hover:text-[#f5f0e8] transition-colors duration-300 text-sm tracking-wider">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
