import { useEffect, useRef } from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (!heroRef.current || !videoRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        videoRef.current,
        {
          scale: isMobile ? 1.1 : 1.15,
          yPercent: -5,
        },
        {
          scale: isMobile ? 1.03 : 1.08,
          yPercent: isMobile ? 4 : 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <Box
      ref={heroRef}
      component="section"
      sx={{
        height: "100vh",
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        ref={videoRef}
        component="video"
        autoPlay
        muted
        loop
        playsInline
        src={
          isMobile ? "/videos/mobile-intro.mp4" : "/videos/desktop-intro.mp4"
        }
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transformOrigin: "center center",
        }}
      />
    </Box>
  );
};

export default Hero;
