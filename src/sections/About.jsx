import { useEffect, useRef } from "react";
import { Box, Container, Grid, Paper, Stack, Typography } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const copyRef = useRef(null);
  const focusRef = useRef(null);
  const statsRef = useRef(null);
  const statCardsRef = useRef([]);

  const stats = [
    { label: "Years of Legacy", value: "25+" },
    { label: "Completed Projects", value: "30+" },
    { label: "Acres Developed", value: "100+" },
    { label: "Plots Delivered", value: "1000+" },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        [headingRef.current, copyRef.current, focusRef.current],
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        },
      );

      const cards = statCardsRef.current.filter(Boolean);
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 78%",
              once: true,
            },
          },
        );
      }

    }, sectionRef);

    return () => matchMedia.revert();
  }, []);

  return (
    <Box
      component="section"
      id="about"
      ref={sectionRef}
      data-scroll-section
      sx={{
        py: { xs: 6, md: 12 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
        scrollMarginTop: { xs: 72, md: 88 },
        background:
          "radial-gradient(circle at 15% 12%, rgba(31,79,63,0.07) 0%, transparent 40%), radial-gradient(circle at 86% 86%, rgba(211,188,145,0.14) 0%, transparent 42%), linear-gradient(180deg, #f6f4ef 0%, #fdfaf5 100%)",
      }}
    >
      <Container maxWidth={false} disableGutters>
        <Grid container spacing={{ xs: 2, md: 4 }} alignItems="stretch">
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                p: { xs: 2.25, sm: 4, md: 6 },
                borderRadius: { xs: 3, md: 5 },
                border: "1px solid rgba(31,79,63,0.16)",
                background:
                  "linear-gradient(150deg, rgba(255,255,255,0.95) 0%, rgba(247,242,233,0.95) 100%)",
              }}
            >
              <Box ref={headingRef}>
                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.main",
                    fontWeight: 800,
                    letterSpacing: 1.4,
                  }}
                >
                  About Kalburgi Developers
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    mt: 1.2,
                    mb: 2,
                    maxWidth: "18ch",
                    fontSize: { xs: "1.8rem", sm: "2.35rem", md: "3rem" },
                    lineHeight: 1.15,
                  }}
                >
                  Founder-Led Development With Strong Execution Roots
                </Typography>
              </Box>
              <Stack ref={copyRef} spacing={1.8} sx={{ maxWidth: "72ch" }}>
                <Typography
                  sx={{
                    color: "text.secondary",
                    lineHeight: 1.85,
                  }}
                >
                  Founder Arvind Kalburgi brings deep experience across
                  construction, land banking, and land development. With 25+
                  years in the industry, the team has delivered multiple
                  residential and commercial landmarks.
                </Typography>
                <Typography sx={{ color: "text.secondary", lineHeight: 1.85 }}>
                  Today, Kalburgi Developers focuses on premium plotted
                  communities designed for long-term value, better
                  infrastructure, and clear legal confidence for families and
                  investors.
                </Typography>
                <Typography
                  sx={{
                    display: { xs: "none", sm: "block" },
                    color: "text.secondary",
                    lineHeight: 1.85,
                  }}
                >
                  Every project is planned with practical execution in mind:
                  access roads, site usability, layout clarity, and long-term
                  livability are all considered before the first plot is handed
                  over.
                </Typography>
              </Stack>

              <Stack
                ref={focusRef}
                spacing={1.4}
                sx={{
                  mt: 3,
                  p: { xs: 1.75, md: 2.8 },
                  borderRadius: 3,
                  border: "1px solid rgba(31,79,63,0.12)",
                  background: "rgba(31,79,63,0.03)",
                }}
              >
                <Typography sx={{ fontWeight: 800, color: "primary.main" }}>
                  What We Prioritize
                </Typography>
                <Grid container spacing={1.5}>
                  {[
                    "Transparent plotting and approvals",
                    "Roads, drainage, and usable infrastructure",
                    "Investor-friendly and family-ready layouts",
                  ].map((item) => (
                    <Grid key={item} size={{ xs: 12, sm: 4 }}>
                      <Paper
                        elevation={0}
                        sx={{
                          height: "100%",
                          p: 1.6,
                          borderRadius: 2,
                          background: "#fffdf8",
                          border: "1px solid rgba(31,79,63,0.08)",
                        }}
                      >
                        <Typography sx={{ color: "text.secondary", lineHeight: 1.6 }}>
                          {item}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Grid
              ref={statsRef}
              container
              spacing={2.2}
            >
              {stats.map((stat, index) => (
                <Grid key={stat.label} size={{ xs: 6, sm: 6 }}>
                  <Paper
                    elevation={0}
                    ref={(el) => {
                      statCardsRef.current[index] = el;
                    }}
                    sx={{
                      p: { xs: 1.75, md: 3 },
                      height: "100%",
                      borderRadius: 3,
                      border: "1px solid rgba(31,79,63,0.16)",
                      background: "rgba(255, 250, 240, 0.86)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 24px rgba(31,79,63,0.12)",
                      },
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        color: "primary.main",
                        lineHeight: 1,
                        fontSize: { xs: "1.65rem", md: "2.2rem" },
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      sx={{ mt: 1.1, color: "text.secondary", fontWeight: 600 }}
                    >
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}

              <Grid size={{ xs: 12 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 2.5, md: 3 },
                    borderRadius: 3,
                    border: "1px solid rgba(31,79,63,0.16)",
                    background:
                      "linear-gradient(135deg, rgba(31,79,63,0.08) 0%, rgba(211,188,145,0.12) 100%)",
                  }}
                >
                  <Typography sx={{ fontWeight: 800, color: "primary.main", mb: 0.8 }}>
                    Built For Confidence
                  </Typography>
                  <Typography sx={{ color: "text.secondary", lineHeight: 1.75 }}>
                    The focus is not only on selling plots. It is on creating
                    developments with a clean layout story, strong location
                    value, and an ownership experience that feels clear from day
                    one.
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
