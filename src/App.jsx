import { useEffect, useRef, useState } from "react";
import {
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { CssBaseline } from "@mui/material";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Intro from "./components/Intro";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";

const INTRO_PLAYED_KEY = "kalburgi_intro_played";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const lenisRef = useRef(null);
  const [showIntro, setShowIntro] = useState(() => {
    const played = sessionStorage.getItem(INTRO_PLAYED_KEY) === "true";
    return !played;
  });

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      smoothWheel: true,
      smoothTouch: false,
      lerp: 0.075,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    const updateScroll = (time) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(updateScroll);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(updateScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (showIntro) return;

    if (location.hash) {
      let secondFrame;
      const firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          const target = document.getElementById(
            decodeURIComponent(location.hash.slice(1)),
          );

          if (!target) return;

          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, {
              offset: location.hash === "" ? 0 : -80,
              duration: 1.15,
            });
          } else {
            target.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "auto"
                : "smooth",
              block: "start",
            });
          }
        });
      });

      return () => {
        cancelAnimationFrame(firstFrame);
        if (secondFrame) cancelAnimationFrame(secondFrame);
      };
    }

    const scrollToTop = () => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
      } else {
        window.scrollTo(0, 0);
      }
    };

    // Reset immediately, then again after paint so Lenis can't restore the
    // previous offset after route content swaps (e.g. Other Projects links).
    scrollToTop();
    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      scrollToTop();
      secondFrame = requestAnimationFrame(scrollToTop);
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [location.hash, location.pathname, showIntro]);

  useEffect(() => {
    const handleHashLink = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target.closest("a[href*='#']");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || !url.hash) return;

      event.preventDefault();

      if (url.pathname === location.pathname && url.hash === location.hash) {
        const target = document.getElementById(
          decodeURIComponent(url.hash.slice(1)),
        );
        if (!target) return;

        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, {
            offset: url.hash === "/" ? 0 : -80,
            duration: 1.15,
          });
        } else {
          target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
            block: "start",
          });
        }
        return;
      }

      navigate(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener("click", handleHashLink);
    return () => document.removeEventListener("click", handleHashLink);
  }, [location.hash, location.pathname, navigate]);

  const handleIntroComplete = () => {
    sessionStorage.setItem(INTRO_PLAYED_KEY, "true");
    setShowIntro(false);
  };

  return (
    <>
      <CssBaseline />
      {showIntro && <Intro onComplete={handleIntroComplete} />}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects/:projectId"
          element={<ProjectDetail key={location.pathname} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
