"use client";

import { useEffect, useRef } from "react";
import { projects } from "../../data";

const cardColors: Record<string, string> = {
  krexa: "#1a1408",
  zktoosh: "#08100a",
  latchai: "#0d0814",
};

export default function QuestsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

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
        const track = trackRef.current;
        const wrapper = wrapperRef.current;
        if (!track || !wrapper) return;

        const getScrollAmount = () => {
          return -(track.scrollWidth - wrapper.offsetWidth);
        };

        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.abs(getScrollAmount()) + window.innerWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const x = getScrollAmount() * self.progress;
            gsap.set(track, { x });
          },
          invalidateOnRefresh: true,
        });

        // Card reveals
        gsap.fromTo(
          ".quest-header",
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
            },
          }
        );

        return () => st.kill();
      }, sectionRef);
    };

    init();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      id="quests"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505]"
      style={{ height: "100vh" }}
    >
      <div className="h-full flex flex-col px-6 py-16">
        {/* Header */}
        <div className="quest-header mb-12 max-w-7xl mx-auto w-full">
          <p className="section-label mb-3">Quests Undertaken</p>
          <div className="gold-line origin-left" style={{ width: "4rem" }} />
        </div>

        {/* Horizontal scroll wrapper */}
        <div
          ref={wrapperRef}
          className="flex-1 overflow-hidden relative"
        >
          <div
            ref={trackRef}
            className="h-scroll-track h-full gap-8 pl-6"
            style={{ width: "max-content", paddingRight: "10vw" }}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="relative h-full flex-shrink-0 group"
                style={{
                  width: "clamp(320px, 60vw, 680px)",
                  background: cardColors[project.id] ?? "#0a0a0a",
                  border: "1px solid rgba(201,168,76,0.1)",
                }}
              >
                {/* Card inner */}
                <div className="h-full flex flex-col p-10 justify-between">
                  {/* Top */}
                  <div>
                    <div className="flex items-start justify-between mb-8">
                      <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.5em] uppercase text-[#c9a84c]">
                        {project.fantasyName}
                      </p>
                      <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-widest uppercase text-[#8a8a8a]">
                        {project.period}
                      </span>
                    </div>

                    <h3
                      className="font-[family-name:var(--font-cinzel)] font-bold text-[#f5f0e8] leading-tight mb-2"
                      style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
                    >
                      {project.title}
                    </h3>
                    <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.3em] uppercase text-[#8a8a8a] mb-8">
                      {project.role}
                    </p>

                    <p className="text-[#8a8a8a] text-base leading-relaxed max-w-md font-light">
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom */}
                  <div>
                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-[family-name:var(--font-jetbrains)] text-[10px] text-[#c9a84c66] border border-[#c9a84c22] px-3 py-1 tracking-wider"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.3em] uppercase text-[#f5f0e8] hover:text-[#c9a84c] transition-colors duration-300 border-b border-[#f5f0e8]/20 hover:border-[#c9a84c] pb-1"
                    >
                      Visit →
                    </a>
                  </div>
                </div>

                {/* Gold bottom line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-[#c9a84c] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
