import { useEffect, useRef } from "react";
import {
  Box,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCarousel from "../components/ProjectCarousel";

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const summaryRef = useRef(null);
  const introRef = useRef(null);
  const carouselWrapRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headerRef.current, summaryRef.current, introRef.current],
        { opacity: 0, y: 36 },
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

      gsap.fromTo(
        carouselWrapRef.current,
        { opacity: 0, y: 40, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: carouselWrapRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Box
      component="section"
      id="portfolio"
      ref={sectionRef}
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2, sm: 3, md: 5, lg: 8 },
        background:
          "radial-gradient(circle at 85% 8%, rgba(31,79,63,0.08) 0%, transparent 42%), linear-gradient(180deg, #fbf7ef 0%, #f3ece0 100%)",
      }}
    >
      <Container maxWidth={false} disableGutters>
        <Grid container spacing={{ xs: 2.5, md: 4 }} alignItems="end">
          <Grid size={{ xs: 12, md: 8 }} ref={headerRef}>
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 800,
                letterSpacing: 1.35,
              }}
            >
              Portfolio
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mt: 0.8,
                maxWidth: "32ch",
                fontSize: { xs: "2rem", sm: "2.3rem", md: "2.9rem" },
                lineHeight: 1.15,
              }}
            >
              Landmark Plotted Communities Across Hubli-Dharwad Growth Corridors
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }} ref={summaryRef}>
            <Stack
              direction="row"
              spacing={1}
              justifyContent={{ xs: "flex-start", md: "flex-end" }}
              flexWrap="wrap"
              useFlexGap
              sx={{ mb: { xs: 0.5, md: 0.2 } }}
            >
              <Chip label="2 Flagship Layouts" sx={{ fontWeight: 700 }} />
              <Chip label="100% Plotted Focus" sx={{ fontWeight: 700 }} />
              <Chip label="Prime Road Access" sx={{ fontWeight: 700 }} />
            </Stack>
          </Grid>
        </Grid>

        <Paper
          ref={introRef}
          elevation={0}
          sx={{
            mt: { xs: 3, md: 4 },
            p: { xs: 2.5, md: 3.2 },
            borderRadius: 4,
            border: "1px solid rgba(31,79,63,0.14)",
            background: "rgba(255,255,255,0.78)",
          }}
        >
          <Grid container spacing={2.4} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                sx={{ fontWeight: 800, color: "primary.main", mb: 0.8 }}
              >
                Two flagship layouts with a clear residential focus
              </Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                Each project is positioned to serve practical end users and
                long-term investors alike. The layouts are designed to balance
                access, usability, and future growth potential while keeping the
                planning easy to understand.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
                useFlexGap
                justifyContent={{ xs: "flex-start", md: "flex-end" }}
              >
                <Chip label="Layout Clarity" sx={{ fontWeight: 700 }} />
                <Chip label="Document Ready" sx={{ fontWeight: 700 }} />
                <Chip label="Site Visit Friendly" sx={{ fontWeight: 700 }} />
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        <Paper
          ref={carouselWrapRef}
          elevation={0}
          sx={{
            mt: { xs: 3, md: 4 },
            mx: { xs: 2, md: 20 },
            p: { xs: 1.2, sm: 1.8, md: 2.2 },
            borderRadius: { xs: 3, md: 4 },
            border: "1px solid rgba(31,79,63,0.14)",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(249,243,235,0.88) 100%)",
          }}
        >
          <ProjectCarousel />
        </Paper>
      </Container>
    </Box>
  );
};

export default Portfolio;
