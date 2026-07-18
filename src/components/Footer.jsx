import { useEffect, useRef } from "react";
import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const leftRef = useRef(null);
  const middleRef = useRef(null);
  const rightRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const matchMedia = gsap.matchMedia();

    matchMedia.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const animatedBlocks = [
          leftRef.current,
          middleRef.current,
          rightRef.current,
        ].filter(Boolean);

        gsap.fromTo(
          animatedBlocks,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          bottomRef.current,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 72%",
              once: true,
            },
          },
        );
      },
      footerRef,
    );

    return () => matchMedia.revert();
  }, []);

  return (
    <Box
      component="footer"
      ref={footerRef}
      data-scroll-section
      sx={{
        position: "relative",
        overflow: "hidden",
        px: { xs: 1.5, sm: 3, md: 6 },
        py: { xs: 5, md: 7 },
        backgroundColor: "#173a2f",
        color: "#f4ecde",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "-45%",
          left: "8%",
          width: { xs: 320, md: 720 },
          aspectRatio: "1",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(216,195,156,0.16) 0%, transparent 68%)",
          pointerEvents: "none",
        }}
      />
      <Grid
        container
        spacing={{ xs: 3, md: 4 }}
        maxWidth={1200}
        sx={{ position: "relative", zIndex: 1, mx: "auto" }}
      >
        <Grid size={{ xs: 12, md: 4 }} ref={leftRef}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            KALBURGI DEVELOPERS
          </Typography>
          <Typography
            sx={{ color: "rgba(244,236,222,0.82)", mb: 1, fontWeight: 700 }}
          >
            AVK Brand Subsidiary
          </Typography>
          <Typography sx={{ color: "rgba(244,236,222,0.82)", lineHeight: 1.8 }}>
            We currently focus on residential plotted developments in and around
            Hubli, delivering trusted layouts with long-term appreciation
            potential.
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }} ref={middleRef}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>
            Quick Links
          </Typography>
          <Stack
            component="nav"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                md: "1fr",
              },
              gap: 1,
            }}
          >
            {[
              { label: "About", href: "/#about" },
              { label: "Portfolio", href: "/#portfolio" },
              { label: "Projects", href: "/#project-showcase" },
              { label: "Contact", href: "/#contact" },
            ].map((item) => (
              <Typography
                component="a"
                key={item.label}
                href={item.href}
                sx={{
                  position: "relative",
                  display: "inline-block",
                  width: "fit-content",
                  color: "rgba(244,236,222,0.82)",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "color 0.25s ease",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: -2,
                    left: 0,
                    width: 0,
                    height: 2,
                    bgcolor: "#d8c39c",
                    transition: "width 0.25s ease",
                  },
                  "&:hover": {
                    color: "#d8c39c",
                    "&::after": { width: "100%" },
                  },
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }} ref={rightRef}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>
            Start a conversation
          </Typography>
          <Typography
            sx={{
              maxWidth: "46ch",
              color: "rgba(244,236,222,0.72)",
              lineHeight: 1.75,
            }}
          >
            Explore a project, ask about documentation, or arrange a site
            visit with our team.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2} sx={{ mt: 2 }}>
            <Button
              component="a"
              href="/#contact"
              variant="contained"
              sx={{
                alignSelf: { xs: "stretch", sm: "flex-start" },
                textTransform: "none",
                borderRadius: 99,
                bgcolor: "#d8c39c",
                color: "#173a2f",
                fontWeight: 800,
              }}
            >
              Contact us
            </Button>
            <Button
              component="a"
              href="/#contact"
              variant="outlined"
              sx={{
                alignSelf: { xs: "stretch", sm: "flex-start" },
                borderColor: "rgba(244,236,222,0.4)",
                borderRadius: 99,
                color: "#f4ecde",
                textTransform: "none",
                "&:hover": {
                  borderColor: "#d8c39c",
                  bgcolor: "rgba(216,195,156,0.08)",
                },
              }}
            >
              Enquire now
            </Button>
          </Stack>
        </Grid>
      </Grid>

      <Typography
        variant="body2"
        ref={bottomRef}
        sx={{
          position: "relative",
          zIndex: 1,
          mt: 5,
          pt: 2,
          borderTop: "1px solid rgba(244,236,222,0.18)",
          textAlign: "center",
          color: "rgba(244,236,222,0.7)",
        }}
      >
        Copyright {new Date().getFullYear()} KALBURGI DEVELOPERS (AVK Brand).
        All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
