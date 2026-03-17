"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useLenis } from "./hooks/useLenis";

import HeroSection from "./components/sections/HeroSection";
import PrologueSection from "./components/sections/PrologueSection";
import QuestsSection from "./components/sections/QuestsSection";
import ArsenalSection from "./components/sections/ArsenalSection";
import ChroniclesSection from "./components/sections/ChroniclesSection";
import RelicsSection from "./components/sections/RelicsSection";
import CathedralSection from "./components/sections/CathedralSection";
import FooterSection from "./components/sections/FooterSection";
import ImageDivider from "./components/ui/ImageDivider";

const Preloader = dynamic(() => import("./components/layout/Preloader"), {
  ssr: false,
});
const CustomCursor = dynamic(
  () => import("./components/layout/CustomCursor"),
  { ssr: false }
);
const Navbar = dynamic(() => import("./components/layout/Navbar"), {
  ssr: false,
});
const ScrollProgress = dynamic(
  () => import("./components/layout/ScrollProgress"),
  { ssr: false }
);
const SoundToggle = dynamic(
  () => import("./components/layout/SoundToggle"),
  { ssr: false }
);

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  // Initialize smooth scroll — must come before sections mount their ScrollTriggers
  useLenis();

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}

      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        <CustomCursor />
        <Navbar />
        <ScrollProgress />
        <SoundToggle />

        <main>
          <HeroSection />
          <PrologueSection />
          <QuestsSection />
          <ImageDivider
            src="/scene3.png"
            alt="A knight kneeling with a glowing sword in a dark gothic hall"
            height="40vh"
          />
          <ArsenalSection />
          <ImageDivider
            src="/scene4.png"
            alt="A lone rider on horseback in a misty dark forest"
            height="40vh"
          />
          <ChroniclesSection />
          <RelicsSection />
          <CathedralSection />
          <FooterSection />
        </main>
      </div>
    </>
  );
}
