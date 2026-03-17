"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function SoundToggle() {
  const [playing, setPlaying] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const howlRef = useRef<any>(null);

  useEffect(() => {
    // Lazy-load Howler only when needed
    return () => {
      howlRef.current?.unload();
    };
  }, []);

  const toggle = useCallback(async () => {
    // Initialize on first click (respects autoplay policy)
    if (!howlRef.current) {
      const { Howl } = await import("howler");
      howlRef.current = new Howl({
        src: ["/ambient.mp3"],
        loop: true,
        volume: 0,
        html5: true,
      });
    }

    const howl = howlRef.current;

    if (playing) {
      howl.fade(0.3, 0, 800);
      setTimeout(() => howl.pause(), 800);
      setPlaying(false);
    } else {
      howl.play();
      howl.fade(0, 0.3, 800);
      setPlaying(true);
    }
  }, [playing]);

  const bars = [
    { maxH: "10px", duration: "0.6s", delay: "0s" },
    { maxH: "14px", duration: "0.8s", delay: "0.1s" },
    { maxH: "8px", duration: "0.5s", delay: "0.2s" },
    { maxH: "14px", duration: "0.7s", delay: "0.05s" },
  ];

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
      aria-label={playing ? "Sound off" : "Sound on"}
    >
      <span className="font-[family-name:var(--font-cinzel)] text-[9px] tracking-[0.4em] uppercase text-[#8a8a8a] group-hover:text-[#c9a84c] transition-colors duration-300">
        {playing ? "Sound on" : "Sound off"}
      </span>
      <span className="flex items-end gap-[2px] h-4">
        {bars.map((bar, i) => (
          <span
            key={i}
            className={`sound-bar ${playing ? "playing" : ""}`}
            style={{
              ["--max-h" as string]: bar.maxH,
              ["--bar-duration" as string]: bar.duration,
              ["--bar-delay" as string]: bar.delay,
              height: playing ? undefined : "3px",
              background: playing ? "#c9a84c" : "#8a8a8a",
            }}
          />
        ))}
      </span>
    </button>
  );
}
