import { useEffect, useRef } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FeaturedProjects = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const introRef = useRef(null);
  const contentRef = useRef(null);
  const cardRefs = useRef([]);
  const statsRef = useRef(null);

  const cards = [
    {
      title: "E-Brochures",
      description:
        "Download concise brochures with project overview, positioning, and key selling points before moving to the internal page.",
      note: "Fast first look",
    },
    {
      title: "Layout Master Plans",
      description:
        "See layout master plans for the current projects in a simplified, visual format with the important planning details up front.",
      note: "Planning clarity",
    },
    {
      title: "Highlights & Amenities",
      description:
        "Compare highlights, amenities, and nearby advantages without reading long blocks of text.",
      note: "Quick comparison",
    },
    {
      title: "Internal Detail Page",
      description:
        "The full project page can carry the expanded specifications, documents, and deeper explanatory content.",
      note: "Full details inside",
    },
  ];

  const stats = [
    { value: "2", label: "Active projects" },
    { value: "100%", label: "Plot-focused" },
    { value: "1", label: "Internal page for depth" },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headingRef.current, introRef.current],
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        },
      );

      const cardsToAnimate = cardRefs.current.filter(Boolean);
      if (cardsToAnimate.length) {
        gsap.fromTo(
          cardsToAnimate,
          { opacity: 0, y: 28, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 78%",
              once: true,
            },
          },
        );
      }

      gsap.fromTo(
        statsRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 82%",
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
      ref={sectionRef}
      sx={{
        py: { xs: 8, md: 11 },
        px: { xs: 2, sm: 3, md: 5, lg: 8 },
        background:
          "radial-gradient(circle at 14% 0%, rgba(31,79,63,0.08) 0%, transparent 35%), linear-gradient(180deg, #fdfaf4 0%, #f4ede0 100%)",
      }}
    >
      <Container maxWidth={false} disableGutters>
        <Stack
          sx={{
            p: { xs: 2.5, sm: 3, md: 4.5 },
            borderRadius: { xs: 4, md: 6 },
            border: "1px solid rgba(31,79,63,0.14)",
            background:
              "linear-gradient(145deg, rgba(255,252,246,0.95) 0%, rgba(240,230,213,0.84) 100%)",
            boxShadow: "0 24px 60px rgba(31,79,63,0.08)",
          }}
        >
          <Grid container spacing={{ xs: 3, md: 4 }} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }} ref={headingRef}>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                  letterSpacing: 1.25,
                }}
              >
                Project Collateral
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  mt: 0.8,
                  fontSize: { xs: "2rem", sm: "2.35rem", md: "2.85rem" },
                  maxWidth: "18ch",
                  lineHeight: 1.12,
                }}
              >
                Everything Buyers Need, Kept Clear and Compact
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }} ref={introRef}>
              <Stack spacing={1.2}>
                <Typography sx={{ color: "text.secondary", lineHeight: 1.8 }}>
                  This section stays short on purpose. The internal project page
                  can hold the detailed brochures, deeper amenities, and
                  expanded layouts.
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip label="Brochures" sx={{ fontWeight: 700 }} />
                  <Chip label="Master Plans" sx={{ fontWeight: 700 }} />
                  <Chip label="Highlights" sx={{ fontWeight: 700 }} />
                  <Chip label="Amenities" sx={{ fontWeight: 700 }} />
                </Stack>
              </Stack>
            </Grid>
          </Grid>

          <Box ref={contentRef} sx={{ mt: { xs: 3, md: 4 } }}>
            <Grid container spacing={2.2}>
              {cards.map((card, index) => (
                <Grid key={card.title} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Paper
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    elevation={0}
                    sx={{
                      p: { xs: 2.1, md: 2.4 },
                      borderRadius: 3,
                      height: "100%",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(250,245,234,0.96) 100%)",
                      border: "1px solid rgba(31,79,63,0.12)",
                      transition:
                        "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 18px 32px rgba(31,79,63,0.10)",
                        borderColor: "rgba(31,79,63,0.22)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        px: 1.2,
                        py: 0.5,
                        borderRadius: 999,
                        bgcolor: "rgba(31,79,63,0.08)",
                        color: "primary.main",
                        fontSize: "0.72rem",
                        fontWeight: 800,
                        mb: 1.4,
                      }}
                    >
                      {card.note}
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{ color: "primary.main", mb: 1 }}
                    >
                      {card.title}
                    </Typography>
                    <Typography
                      sx={{ color: "text.secondary", lineHeight: 1.75 }}
                    >
                      {card.description}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Grid
            ref={statsRef}
            container
            spacing={2}
            sx={{ mt: { xs: 3, md: 4 } }}
          >
            {stats.map((stat) => (
              <Grid key={stat.label} size={{ xs: 12, sm: 4 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "rgba(255,255,255,0.65)",
                    border: "1px solid rgba(31,79,63,0.12)",
                    textAlign: "center",
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{ color: "primary.main", lineHeight: 1 }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    sx={{ mt: 0.8, color: "text.secondary", fontWeight: 600 }}
                  >
                    {stat.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Button
            variant="contained"
            endIcon={<ArrowOutwardRoundedIcon />}
            sx={{
              mt: 3,
              alignSelf: "flex-start",
              textTransform: "none",
              borderRadius: 99,
              bgcolor: "primary.main",
              px: 3,
              py: 1.05,
              fontWeight: 700,
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
              "&:hover": {
                bgcolor: "primary.main",
                transform: "translateY(-2px)",
                boxShadow: "0 14px 24px rgba(31,79,63,0.24)",
              },
            }}
          >
            Explore Internal Project Page
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default FeaturedProjects;
