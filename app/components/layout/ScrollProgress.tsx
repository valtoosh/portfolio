"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed right-0 top-0 bottom-0 w-px z-50 pointer-events-none">
      <div
        className="w-full bg-[#c9a84c] transition-none origin-top"
        style={{ height: `${progress}%` }}
      />
    </div>
  );
}
