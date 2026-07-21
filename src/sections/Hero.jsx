import { useEffect, useRef, useState } from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import MarqueeBanner from "../components/MarqueeBanner";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const shadeRef = useRef(null);
  const scrollLineRef = useRef(null);
  const theme = useTheme();
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [isMobile, setIsMobile] = useState(null);
  const [mediaReady, setMediaReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      `(max-width:${theme.breakpoints.values.sm}px)`,
    );
    const sync = () => {
      setIsMobile(media.matches);
      setMediaReady(false);
    };

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [theme.breakpoints.values.sm]);

  useEffect(() => {
    if (!heroRef.current || !videoRef.current || !mediaReady || reduceMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      timeline
        .fromTo(
          videoRef.current,
          {
            autoAlpha: 0,
            scale: isMobile ? 1.04 : 1.06,
          },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.9,
          },
          0,
        )
        .fromTo(
          shadeRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.7 },
          0.05,
        )
        .fromTo(
          scrollLineRef.current,
          { scaleY: 0, autoAlpha: 0 },
          {
            scaleY: 1,
            autoAlpha: 1,
            duration: 0.55,
            transformOrigin: "top center",
          },
          0.35,
        );
    }, heroRef);

    return () => ctx.revert();
  }, [isMobile, mediaReady, reduceMotion]);

  const videoSrc =
    isMobile === null
      ? null
      : isMobile
        ? "/videos/mobile-intro.mp4"
        : "/videos/desktop-intro.mp4";

  return (
    <Box
      ref={heroRef}
      component="section"
      id="top"
      data-scroll-section
      sx={{
        height: { xs: "100svh", md: "100vh" },
        width: "100%",
        position: "relative",
        overflow: "hidden",
        bgcolor: "#102e25",
      }}
    >
      {videoSrc && (
        <Box
          ref={videoRef}
          component="video"
          key={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          src={videoSrc}
          onLoadedData={() => setMediaReady(true)}
          onCanPlay={() => setMediaReady(true)}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transformOrigin: "center center",
            opacity: mediaReady || reduceMotion ? undefined : 0,
            visibility: mediaReady || reduceMotion ? "visible" : "hidden",
          }}
        />
      )}
      <Box
        ref={shadeRef}
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(9,29,23,0.08) 35%, rgba(9,29,23,0.72) 100%)",
          pointerEvents: "none",
          opacity: mediaReady || reduceMotion ? 1 : 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          bottom: {
            xs: "calc(56px + env(safe-area-inset-bottom, 0px))",
            md: 72,
          },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
          transform: "translateX(-50%)",
          color: "#fff",
          zIndex: 2,
        }}
      >
        <Box
          ref={scrollLineRef}
          sx={{
            width: 1,
            height: 54,
            bgcolor: "rgba(255,255,255,0.72)",
            transformOrigin: "top center",
            opacity: mediaReady || reduceMotion ? undefined : 0,
          }}
        />
      </Box>
      <Box
        sx={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 3,
        }}
      >
        <MarqueeBanner
          words={[
            "A NEW CHAPTER OF PREMIUM NATURE LIVING",
            "COMING SOON",
            "AVK GARDENIA",
          ]}
          separator="●"
          bgColor="#d8c39c"
          color="#102e25"
          speed={60}
          direction="left"
          pauseOnHover
        />
      </Box>
    </Box>
  );
};

export default Hero;
