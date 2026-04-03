import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import gsap from "gsap";

const DEFAULT_PROJECTS = [
  {
    title: "Project 1 | Gopankoppa Village, Hubli",
    location: "R.S.No.67/1, Gopankoppa Village, Hubli, Karnataka",
    type: "Residential Plotted Development",
    status: "Ongoing",
    units: "43 Plots | 25,394 sqm (273,242 sqft)",
    summary: "Premium plotted development with clear approvals and a compact, execution-ready layout.",
    description:
      "Premium farm house and residential layout with standardized 18m x 30m plots alongside ODD-shaped inventory. Clear documentation and civic approvals in place for immediate execution.",
    quickFacts: ["43 plots", "9m / 12m roads", "Approvals in place"],
    highlights: [
      "43 residential and farm plots",
      "Standardized 18m x 30m sizing",
      "Wide internal roads (9m, 12m)",
      "Clear site plan and approvals",
    ],
    amenities: [
      "Gated community entry",
      "Street lighting on all roads",
      "Water and drainage network",
      "6m sidewalks",
    ],
    brochureLabel: "Download E-Brochure",
    masterPlanLabel: "View Master Plan",
    documentUrl: "/documents/project1-masterplan.pdf",
    image:
      "linear-gradient(135deg, rgba(20,50,40,0.95) 0%, rgba(31,79,63,0.85) 48%, rgba(225,208,173,0.75) 100%)",
  },
  {
    title: "Project 2 | Byahatti Village, Dharwad",
    location:
      "R.S.No.915(Part)+916(Part)+917(Part), Byahatti, Hubli Taluk, Dharwad",
    type: "Residential Plotted Development",
    status: "Upcoming Launch",
    units: "116 Plots | 20,508 sqm (220,666 sqft)",
    summary: "Large-format plotted community positioned for long-term growth demand.",
    description:
      "Large-format mixed-use residential layout on the Dharwad growth corridor. Diverse plot sizes from 9x12m to 12m-wide plots, designed for varied buyer profiles and investment returns.",
    quickFacts: ["116 plots", "Growth corridor", "Varied plot sizes"],
    highlights: [
      "116 plots in multiple sizes",
      "Growth corridor connectivity",
      "10m, 12m, 10x18m plot options",
      "Infrastructure-first development",
    ],
    amenities: [
      "Park and green spaces",
      "Blacktop roads throughout",
      "Power substation infrastructure",
      "Storm water management",
    ],
    brochureLabel: "Download E-Brochure",
    masterPlanLabel: "View Master Plan",
    documentUrl: "/documents/project2-masterplan.pdf",
    image:
      "linear-gradient(135deg, rgba(34,69,56,0.95) 0%, rgba(88,116,78,0.8) 48%, rgba(242,228,194,0.76) 100%)",
  },
];

const AUTOPLAY_MS = 5000;

const ProjectCarousel = ({ items = DEFAULT_PROJECTS }) => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const stageRef = useRef(null);
  const mediaRef = useRef(null);
  const contentRef = useRef(null);

  const visibleProjects = useMemo(
    () =>
      items.map((project, index) => ({
        ...project,
        isActive: index === active,
      })),
    [active, items],
  );

  const current = items[active];

  useEffect(() => {
    if (!current) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline.fromTo(
        stageRef.current,
        { opacity: 0, y: 24, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55 },
      );

      timeline.fromTo(
        mediaRef.current,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.7 },
        "<0.05",
      );

      const contentItems = contentRef.current?.querySelectorAll("[data-animate='item']");
      if (contentItems?.length) {
        timeline.fromTo(
          contentItems,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.08 },
          "<0.05",
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [active, current]);

  useEffect(() => {
    if (!items.length) return;
    if (active >= items.length) {
      setActive(0);
    }
  }, [active, items.length]);

  useEffect(() => {
    if (isPaused || items.length <= 1) return undefined;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  const goPrev = () => setActive((prev) => (prev - 1 + items.length) % items.length);
  const goNext = () => setActive((prev) => (prev + 1) % items.length);

  if (!current) return null;

  return (
    <Box
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      sx={{ display: "grid", gap: { xs: 2, md: 3 } }}
    >
      <Box
        ref={stageRef}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          border: "1px solid rgba(31,79,63,0.2)",
          background: "#fffaf2",
          boxShadow: "var(--sand-shadow)",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.25fr 1fr" },
          minHeight: { xs: "auto", md: 380 },
        }}
      >
        <Box
          ref={mediaRef}
          sx={{
            minHeight: { xs: 180, sm: 220, md: 360 },
            position: "relative",
            background: current.image,
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(0deg, rgba(20,50,40,0.42) 0%, rgba(20,50,40,0.12) 45%, rgba(20,50,40,0.02) 100%)",
            }}
          />
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            sx={{ position: "absolute", left: 16, right: 16, bottom: 16 }}
          >
            <Chip
              label={current.type}
              sx={{ bgcolor: "rgba(255,250,242,0.92)", fontWeight: 700 }}
            />
            <Chip
              label={current.status}
              sx={{ bgcolor: "rgba(31,79,63,0.88)", color: "#f8f5ef" }}
            />
          </Stack>
        </Box>

        <Stack ref={contentRef} spacing={1.5} sx={{ p: { xs: 2, md: 3.5 } }}>
          <Box data-animate="item">
            <Typography
              variant="h4"
              sx={{ color: "primary.main", fontSize: { xs: "1.45rem", md: "2rem" } }}
            >
              {current.title}
            </Typography>
          </Box>

          <Box data-animate="item">
            <Typography
              variant="subtitle1"
              sx={{ color: "text.secondary", fontWeight: 700, fontSize: { xs: "0.92rem", md: "1rem" } }}
            >
              {current.location}
            </Typography>
          </Box>

          <Box data-animate="item">
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                lineHeight: 1.6,
                display: { xs: "none", sm: "block" },
              }}
            >
              {current.description}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                lineHeight: 1.55,
                display: { xs: "block", sm: "none" },
              }}
            >
              {current.summary}
            </Typography>
          </Box>

          <Box data-animate="item">
            <Typography variant="body2" sx={{ color: "#274d3f", fontWeight: 700 }}>
              {current.units}
            </Typography>
          </Box>

          <Box data-animate="item" sx={{ display: { xs: "block", sm: "none" } }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {current.quickFacts?.map((fact) => (
                <Chip
                  key={fact}
                  label={fact}
                  size="small"
                  sx={{ bgcolor: "rgba(216,195,156,0.35)" }}
                />
              ))}
            </Stack>
          </Box>

          <Box data-animate="item" sx={{ display: { xs: "none", sm: "block" } }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {current.highlights.map((highlight) => (
                <Chip
                  key={highlight}
                  label={highlight}
                  size="small"
                  sx={{ bgcolor: "rgba(216,195,156,0.35)" }}
                />
              ))}
            </Stack>
          </Box>

          <Box data-animate="item" sx={{ display: { xs: "none", md: "block" } }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {current.amenities.map((item) => (
                <Chip key={item} label={item} variant="outlined" size="small" />
              ))}
            </Stack>
          </Box>

          <Divider sx={{ display: { xs: "none", sm: "block" }, borderColor: "rgba(31,79,63,0.14)" }} />

          <Stack data-animate="item" direction={{ xs: "column", sm: "row" }} spacing={1.2}>
            <Button
              component="a"
              href={`${current.documentUrl}?type=brochure`}
              download
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                textTransform: "none",
                px: 2.2,
                py: 1,
                borderRadius: 99,
                backgroundColor: "primary.main",
                width: { xs: "100%", sm: "auto" },
              }}
            >
              {current.brochureLabel}
            </Button>
            <Button
              component="a"
              href={current.documentUrl}
              download
              variant="outlined"
              sx={{
                textTransform: "none",
                px: 2.2,
                py: 1,
                borderRadius: 99,
                borderColor: "rgba(31,79,63,0.45)",
                width: { xs: "100%", sm: "auto" },
              }}
            >
              {current.masterPlanLabel}
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 1.2,
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        }}
      >
        {visibleProjects.map((project, index) => (
          <Box
            key={project.title}
            onClick={() => setActive(index)}
            sx={{
              p: { xs: 1.2, md: 1.5 },
              borderRadius: 2.5,
              cursor: "pointer",
              border: "1px solid",
              borderColor: project.isActive
                ? "primary.main"
                : "rgba(31,79,63,0.2)",
              backgroundColor: project.isActive
                ? "rgba(240,230,214,0.78)"
                : "rgba(255,250,242,0.9)",
              transform: project.isActive ? "translateY(-3px)" : "translateY(0)",
              transition: "all 280ms ease",
              minHeight: 92,
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                color: "primary.main",
                fontWeight: 800,
                fontSize: { xs: "0.88rem", md: "0.95rem" },
              }}
            >
              {project.title}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mt: 0.5 }}>
              {project.location}
            </Typography>
          </Box>
        ))}
      </Box>

      <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
        <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600 }}>
          {items.length} project{items.length === 1 ? "" : "s"} available
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button
            onClick={goPrev}
            startIcon={<ChevronLeftRoundedIcon />}
            variant="outlined"
            sx={{ textTransform: "none", borderRadius: 99 }}
            disabled={items.length <= 1}
          >
            Prev
          </Button>
          <Button
            onClick={goNext}
            endIcon={<ChevronRightRoundedIcon />}
            variant="contained"
            sx={{
              textTransform: "none",
              borderRadius: 99,
              backgroundColor: "primary.main",
            }}
            disabled={items.length <= 1}
          >
            Next
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ProjectCarousel;