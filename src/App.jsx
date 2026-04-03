import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Intro from "./components/Intro";
import Home from "./pages/Home";

const INTRO_PLAYED_KEY = "kalburgi_intro_played";

const App = () => {
  const [showIntro, setShowIntro] = useState(() => {
    const played = sessionStorage.getItem(INTRO_PLAYED_KEY) === "true";
    return !played;
  });

  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      smoothTouch: false,
      lerp: 0.08,
      wheelMultiplier: 1,
    });

    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      ScrollTrigger.update();
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem(INTRO_PLAYED_KEY, "true");
    setShowIntro(false);
  };

  return (
    <>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      {showIntro && <Intro onComplete={handleIntroComplete} />}
    </>
  );
};

export default App;
