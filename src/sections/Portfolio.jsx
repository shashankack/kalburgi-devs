import { useEffect, useRef } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectGrid from "../components/ProjectGrid";
import { projectGridContent } from "../locales/en";

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const summaryRef = useRef(null);
  const projectGridRef = useRef(null);
  const metricRefs = useRef([]);
  const guideRef = useRef(null);

  const projects = projectGridContent.projects;
  const metrics = [
    { value: projects.length, label: "Flagship completed projects" },
    {
      value: projects.filter((project) => project.status === "Completed")
        .length,
      label: "Completed projects",
    },
    {
      value: projects.filter((project) =>
        ["Upcoming", "Pre-launch", "Planning"].includes(project.status),
      ).length,
      label: "Upcoming projects",
    },
  ];

  const journey = [
    {
      icon: <TouchAppOutlinedIcon />,
      title: "Explore",
      copy: "Tap a project to open its complete overview.",
    },
    {
      icon: <LocationOnOutlinedIcon />,
      title: "Compare",
      copy: "Review location, plot inventory, area, and project status.",
    },
    {
      icon: <DescriptionOutlinedIcon />,
      title: "Connect",
      copy: "Open available documents or ask our team for current project details.",
    },
  ];

  useEffect(() => {
    if (!sectionRef.current) return;

    const matchMedia = gsap.matchMedia();

    matchMedia.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          [headerRef.current, summaryRef.current],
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

        const metricCards = metricRefs.current.filter(Boolean);
        gsap.fromTo(
          metricCards,
          { autoAlpha: 0, y: 22, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.62,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: summaryRef.current,
              start: "top 78%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          guideRef.current?.children,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: guideRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      },
      sectionRef,
    );

    return () => matchMedia.revert();
  }, []);

  return (
    <Box
      component="section"
      id="portfolio"
      ref={sectionRef}
      data-scroll-section
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 6, md: 13 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
        scrollMarginTop: { xs: 72, md: 88 },
        background:
          "radial-gradient(circle at 92% 5%, rgba(31,79,63,0.1) 0%, transparent 34%), linear-gradient(180deg, #fbf8f1 0%, #f0e8db 100%)",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "8%",
          right: "-9vw",
          width: { xs: 260, md: 620 },
          aspectRatio: "1",
          borderRadius: "42% 58% 63% 37%",
          border: "1px solid rgba(31,79,63,0.1)",
          background:
            "radial-gradient(circle, rgba(211,188,145,0.25), transparent 68%)",
          pointerEvents: "none",
        }}
      />
      <Container
        maxWidth={false}
        disableGutters
        sx={{ position: "relative", zIndex: 1 }}
      >
        <Grid container spacing={{ xs: 3, md: 8 }} alignItems="start">
          <Grid size={{ xs: 12, md: 7 }} ref={headerRef}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ color: "primary.main" }}
            >
              <Typography
                variant="overline"
                sx={{ fontWeight: 800, letterSpacing: 1.6 }}
              >
                Portfolio / {String(projects.length).padStart(2, "0")}
              </Typography>
              <Box
                sx={{
                  width: { xs: 42, md: 80 },
                  height: 1,
                  bgcolor: "rgba(31,79,63,0.38)",
                }}
              />
            </Stack>
            <Typography
              variant="h2"
              sx={{
                mt: { xs: 1.5, md: 2.2 },
                maxWidth: "17ch",
                fontSize: {
                  xs: "2.05rem",
                  sm: "3.15rem",
                  md: "clamp(3.3rem, 5vw, 5.4rem)",
                },
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
              }}
            >
              Land shaped for{" "}
              <Box component="span" sx={{ color: "primary.main" }}>
                life, growth
              </Box>{" "}
              and lasting value.
            </Typography>
            <Typography
              sx={{
                mt: 2,
                maxWidth: "58ch",
                color: "text.secondary",
                fontSize: { xs: "1rem", md: "1.08rem" },
                lineHeight: 1.68,
              }}
            >
              A growing portfolio of residential communities, nature-led estates
              and commercial landmarks across the Hubli–Dharwad region.
            </Typography>
            <Button
              href="#project-showcase"
              endIcon={<ArrowDownwardRoundedIcon />}
              sx={{
                mt: 2.5,
                p: 0,
                color: "primary.main",
                fontWeight: 800,
                textTransform: "none",
                "&:hover": { bgcolor: "transparent", opacity: 0.72 },
              }}
            >
              Explore the layouts
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }} ref={summaryRef}>
            <Typography
              variant="overline"
              sx={{
                color: "text.secondary",
                fontWeight: 800,
                letterSpacing: 1.4,
              }}
            >
              Portfolio at a glance
            </Typography>
            <Grid container spacing={1.2} sx={{ mt: 0.6 }}>
              {metrics.map((metric, index) => (
                <Grid
                  key={metric.label}
                  size={{ xs: index === 2 ? 12 : 6, sm: 4, md: 12 }}
                >
                  <Box
                    ref={(element) => {
                      metricRefs.current[index] = element;
                    }}
                    sx={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: 2,
                      p: { xs: 1.4, md: 2.2 },
                      borderTop: "1px solid rgba(31,79,63,0.18)",
                      background:
                        index === 0
                          ? "linear-gradient(90deg, rgba(31,79,63,0.07), transparent)"
                          : "transparent",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "primary.main",
                        fontFamily: '"Manrope", sans-serif',
                        fontSize: { xs: "1.7rem", md: "2.3rem" },
                        fontWeight: 600,
                        lineHeight: 1,
                      }}
                    >
                      {metric.value}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        maxWidth: "13ch",
                        color: "text.secondary",
                        fontWeight: 700,
                        textAlign: "right",
                      }}
                    >
                      {metric.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              flexWrap="wrap"
              sx={{ mt: 2 }}
            >
              <Chip
                icon={<ExploreOutlinedIcon />}
                label="Hubli–Dharwad"
                variant="outlined"
                sx={{ borderColor: "rgba(31,79,63,0.2)", fontWeight: 700 }}
              />
              <Chip
                label="Residential plotted"
                sx={{ bgcolor: "rgba(31,79,63,0.08)", fontWeight: 700 }}
              />
            </Stack>
          </Grid>
        </Grid>

        <Box
          id="project-showcase"
          ref={projectGridRef}
          sx={{ mt: { xs: 5, md: 9 }, scrollMarginTop: 80 }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "flex-end" }}
            justifyContent="space-between"
            gap={2}
            sx={{ mb: 2.5 }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                Interactive project explorer
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  mt: 0.5,
                  color: "text.primary",
                  fontSize: { xs: "1.5rem", md: "2rem" },
                }}
              >
                Choose a development to see the complete picture
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                maxWidth: "36ch",
                color: "text.secondary",
                lineHeight: 1.65,
                textAlign: { xs: "left", sm: "right" },
              }}
            >
              Tap a card to open the full project page.
            </Typography>
          </Stack>

          <Box
            sx={{
              p: { xs: 1, sm: 1.5 },
              border: "1px solid rgba(31,79,63,0.14)",
              borderRadius: { xs: 3.5, md: 5 },
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.82), rgba(244,235,221,0.68))",
              boxShadow: "0 30px 80px rgba(31,54,43,0.1)",
            }}
          >
            <ProjectGrid items={projects} />
          </Box>
        </Box>

        <Grid
          ref={guideRef}
          container
          spacing={1.5}
          sx={{ mt: { xs: 3, md: 4 } }}
        >
          {journey.map((step, index) => (
            <Grid key={step.title} size={{ xs: 12, sm: 4 }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr",
                  gap: 1.5,
                  height: "100%",
                  p: { xs: 2, md: 2.5 },
                  borderTop: "1px solid rgba(31,79,63,0.2)",
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "#fffaf2",
                    "& svg": { fontSize: 19 },
                  }}
                >
                  {step.icon}
                </Box>
                <Box>
                  <Stack
                    direction="row"
                    alignItems="baseline"
                    justifyContent="space-between"
                  >
                    <Typography sx={{ color: "primary.main", fontWeight: 800 }}>
                      {step.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary", fontWeight: 800 }}
                    >
                      0{index + 1}
                    </Typography>
                  </Stack>
                  <Typography
                    variant="body2"
                    sx={{ mt: 0.6, color: "text.secondary", lineHeight: 1.65 }}
                  >
                    {step.copy}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Portfolio;
