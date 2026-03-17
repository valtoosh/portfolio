"use client";

import { useEffect, useRef } from "react";
import { experiences } from "../../data";

export default function ChroniclesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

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
          ".chronicles-header",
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

        // Timeline line draws down
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 2,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: ".timeline-container",
              start: "top 70%",
              end: "bottom 80%",
              scrub: 1,
            },
          }
        );

        // Entries animate in
        gsap.utils.toArray<HTMLElement>(".timeline-entry").forEach((entry, i) => {
          const isLeft = i % 2 === 0;
          gsap.fromTo(
            entry,
            { x: isLeft ? -40 : 40, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: entry,
                start: "top 80%",
              },
            }
          );
        });
      }, sectionRef);
    };

    init();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      id="chronicles"
      ref={sectionRef}
      className="py-32 px-6 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="chronicles-header mb-24">
          <p className="section-label mb-4">Chronicles</p>
          <h2
            className="font-[family-name:var(--font-cinzel)] font-bold text-[#f5f0e8] leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            The<br />
            <span className="text-[#c9a84c]">Journey</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="timeline-container relative">
          {/* Center line */}
          <div
            ref={lineRef}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#c9a84c22] origin-top will-change-transform"
            style={{ transform: "scaleY(0)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#c9a84c] to-[#c9a84c22]" />
          </div>

          <div className="space-y-16 md:space-y-0">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`timeline-entry relative md:grid md:grid-cols-2 md:gap-16 mb-16 will-change-transform`}
                >
                  {/* Content */}
                  <div
                    className={`${
                      isLeft ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"
                    } py-4`}
                  >
                    {/* Dot */}
                    <div
                      className={`hidden md:block absolute top-6 w-2 h-2 rounded-full bg-[#c9a84c] border-2 border-[#050505] ${
                        isLeft
                          ? "left-1/2 -translate-x-1/2"
                          : "left-1/2 -translate-x-1/2"
                      }`}
                    />

                    <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-[#c9a84c] mb-3">
                      {exp.period}
                    </p>
                    <h3 className="font-[family-name:var(--font-cinzel)] font-bold text-[#f5f0e8] text-xl mb-1">
                      {exp.title}
                    </h3>
                    <p className="font-[family-name:var(--font-cinzel)] text-sm text-[#8a8a8a] mb-4">
                      {exp.company}
                      {exp.companyUrl && (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-2 text-[#c9a84c] hover:text-[#f5f0e8] transition-colors text-[10px] tracking-widest"
                        >
                          ↗
                        </a>
                      )}
                      <span className="text-[#8a8a8a33] mx-2">·</span>
                      <span className="text-[10px] tracking-widest uppercase">{exp.location}</span>
                    </p>
                    <p className="text-[#8a8a8a] text-sm leading-relaxed font-light">
                      {exp.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
