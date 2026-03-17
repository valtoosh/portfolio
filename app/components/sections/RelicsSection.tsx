"use client";

import { useEffect, useRef } from "react";
import { achievements } from "../../data";

export default function RelicsSection() {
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
          ".relics-header",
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

        gsap.utils.toArray<HTMLElement>(".relic-item").forEach((item) => {
          gsap.fromTo(
            item,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.2,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: item,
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
      id="relics"
      ref={sectionRef}
      className="py-32 px-6 bg-[#0a0a0a]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relics-header mb-20">
          <p className="section-label mb-4">Spoils of War</p>
          <h2
            className="font-[family-name:var(--font-cinzel)] font-bold text-[#f5f0e8] leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Relics &<br />
            <span className="text-[#c9a84c]">Recognition</span>
          </h2>
        </div>

        <div className="space-y-12">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="relic-item border-l-2 border-[#c9a84c] pl-8 py-2"
              style={{ clipPath: "inset(0 100% 0 0)" }}
            >
              <div className="flex items-start gap-4 flex-wrap">
                {item.type === "award" && (
                  <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-[#c9a84c] border border-[#c9a84c33] px-3 py-1 mt-1 flex-shrink-0">
                    Winner
                  </span>
                )}
                {item.type === "research" && (
                  <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-[#8a8a8a] border border-[#8a8a8a33] px-3 py-1 mt-1 flex-shrink-0">
                    Research
                  </span>
                )}
                <div>
                  <h3 className="font-[family-name:var(--font-cinzel)] font-bold text-[#f5f0e8] text-xl leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest uppercase text-[#8a8a8a] mt-2">
                    {item.org} &nbsp;·&nbsp; {item.year}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
