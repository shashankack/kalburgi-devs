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
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectGridContent } from "../locales/en";

gsap.registerPlugin(ScrollTrigger);

const FeaturedProjects = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const introRef = useRef(null);
  const libraryRef = useRef(null);
  const cardRefs = useRef([]);
  const calloutRef = useRef(null);

  const projects = projectGridContent.projects;

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        [headingRef.current, introRef.current],
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        cardRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 36, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: libraryRef.current,
            start: "top 78%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        calloutRef.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: calloutRef.current,
            start: "top 84%",
            once: true,
          },
        },
      );

    }, sectionRef);

    return () => matchMedia.revert();
  }, []);

  return (
    <Box
      component="section"
      id="documents"
      ref={sectionRef}
      data-scroll-section
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 6, md: 12 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
        scrollMarginTop: { xs: 72, md: 88 },
        background: "linear-gradient(180deg, #f0e8db 0%, #f7f2e9 100%)",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "4%",
          left: "8%",
          width: { xs: 260, md: 620 },
          aspectRatio: "1",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(216,195,156,0.2), transparent 68%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth={false} disableGutters>
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            p: { xs: 2, sm: 3.5, md: 5, lg: 6 },
            borderRadius: { xs: 3, md: 7 },
            color: "#f8f1e5",
            background:
              "radial-gradient(circle at 100% 0%, rgba(216,195,156,0.18), transparent 34%), linear-gradient(145deg, #173a2f 0%, #102b23 100%)",
            boxShadow: "0 32px 90px rgba(20,50,40,0.2)",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: -140,
              right: -90,
              width: 390,
              aspectRatio: "1",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "41% 59% 45% 55%",
              transform: "rotate(18deg)",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 40,
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "inherit",
              },
            }}
          />

          <Grid container spacing={{ xs: 2.5, md: 7 }} alignItems="end">
            <Grid size={{ xs: 12, md: 7 }} ref={headingRef}>
              <Stack direction="row" spacing={1.4} alignItems="center">
                <FolderOpenOutlinedIcon sx={{ color: "#d8c39c" }} />
                <Typography
                  variant="overline"
                  sx={{ color: "#d8c39c", fontWeight: 800, letterSpacing: 1.6 }}
                >
                  Project library / 03
                </Typography>
              </Stack>
              <Typography
                variant="h2"
                sx={{
                  mt: 1.5,
                  maxWidth: "15ch",
                  color: "#fffaf2",
                  fontSize: {
                    xs: "2rem",
                    sm: "3rem",
                    md: "clamp(3.2rem, 4.8vw, 5rem)",
                  },
                  lineHeight: 1,
                  letterSpacing: "-0.035em",
                }}
              >
                Every detail, ready when you are.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }} ref={introRef}>
              <Typography
                sx={{
                  maxWidth: "52ch",
                  color: "rgba(248,241,229,0.74)",
                  fontSize: { xs: "1rem", md: "1.08rem" },
                  lineHeight: 1.68,
                }}
              >
                Review the essential project documents without searching
                through multiple pages. Each development has its brochure and
                master plan grouped in one clear workspace.
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 2 }}>
                {["Brochures", "Master plans", "Direct access"].map((label) => (
                  <Chip
                    key={label}
                    label={label}
                    size="small"
                    variant="outlined"
                    sx={{
                      color: "rgba(255,250,242,0.84)",
                      borderColor: "rgba(255,255,255,0.2)",
                    }}
                  />
                ))}
              </Stack>
            </Grid>
          </Grid>

          <Grid
            ref={libraryRef}
            container
            spacing={2}
            sx={{ mt: { xs: 3.5, md: 6 } }}
          >
            {projects.map((project, index) => (
              <Grid key={project.id} size={{ xs: 12, md: 6 }}>
                <Box
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    minHeight: { xs: "auto", md: 440 },
                    height: "100%",
                    p: { xs: 2, sm: 3, md: 3.5 },
                    overflow: "hidden",
                    borderRadius: { xs: 3, md: 4 },
                    color: "text.primary",
                    bgcolor: "#fffaf2",
                    border: "1px solid rgba(255,255,255,0.16)",
                    transition:
                      "transform 350ms ease, box-shadow 350ms ease, border-color 350ms ease",
                    "&:hover, &:focus-within": {
                      transform: "translateY(-7px)",
                      boxShadow: "0 26px 48px rgba(3,20,15,0.24)",
                      borderColor: "rgba(216,195,156,0.72)",
                    },
                  }}
                >
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      width: 150,
                      height: 150,
                      backgroundColor: "#173a2f",
                      backgroundImage: project.thumbnail
                        ? `url(${project.thumbnail})`
                        : "linear-gradient(135deg, #102e25 0%, #28634e 52%, #d9c394 100%)",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      clipPath: "polygon(42% 0, 100% 0, 100% 100%, 0 100%)",
                      opacity: 0.9,
                    }}
                  />

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ position: "relative" }}
                  >
                    <Chip
                      label={project.status}
                      size="small"
                      sx={{
                        bgcolor: "rgba(31,79,63,0.08)",
                        color: "primary.main",
                        fontWeight: 800,
                      }}
                    />
                    <Typography
                      sx={{
                        pr: 0.5,
                        color: "#fffaf2",
                        fontSize: "0.76rem",
                        fontWeight: 800,
                        letterSpacing: 1.2,
                      }}
                    >
                      0{index + 1}
                    </Typography>
                  </Stack>

                  <Box sx={{ position: "relative", mt: { xs: 3.5, md: 5 } }}>
                    <Typography
                      component="h3"
                      sx={{
                        color: "primary.main",
                        fontFamily: '"Manrope", sans-serif',
                        fontSize: { xs: "1.6rem", md: "2.15rem" },
                        fontWeight: 600,
                        lineHeight: 1.1,
                      }}
                    >
                      {project.title}
                    </Typography>
                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 1 }}>
                      <LocationOnOutlinedIcon
                        sx={{ color: "text.secondary", fontSize: 17 }}
                      />
                      <Typography
                        variant="body2"
                        sx={{ color: "text.secondary", fontWeight: 700 }}
                      >
                        {project.region}
                      </Typography>
                    </Stack>
                    <Typography
                      sx={{
                        mt: 2,
                        maxWidth: "52ch",
                        color: "text.secondary",
                        lineHeight: 1.7,
                      }}
                    >
                      {project.summary}
                    </Typography>
                  </Box>

                  <Stack spacing={1} sx={{ mt: "auto", pt: { xs: 2.5, md: 3 } }}>
                    <Button
                      component="a"
                      href={project.brochureUrl}
                      download
                      fullWidth
                      variant="contained"
                      startIcon={<DownloadRoundedIcon />}
                      sx={{
                        justifyContent: "space-between",
                        borderRadius: 2.5,
                        px: 2,
                        py: 1.2,
                        textTransform: "none",
                        boxShadow: "none",
                      }}
                    >
                      {project.brochureLabel}
                    </Button>
                    <Button
                      component="a"
                      href={project.masterPlanUrl}
                      target="_blank"
                      rel="noreferrer"
                      fullWidth
                      variant="outlined"
                      startIcon={<DescriptionOutlinedIcon />}
                      endIcon={<ArrowOutwardRoundedIcon />}
                      sx={{
                        justifyContent: "space-between",
                        borderRadius: 2.5,
                        px: 2,
                        py: 1.15,
                        borderColor: "rgba(31,79,63,0.22)",
                        textTransform: "none",
                      }}
                    >
                      {project.masterPlanLabel}
                    </Button>
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Grid
            ref={calloutRef}
            container
            spacing={2}
            alignItems="center"
            sx={{
              mt: { xs: 3, md: 4 },
              pt: { xs: 3, md: 4 },
              borderTop: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                variant="h5"
                sx={{ color: "#fffaf2", fontSize: { xs: "1.35rem", md: "1.65rem" } }}
              >
                Not sure which layout fits your plans?
              </Typography>
              <Typography
                sx={{ mt: 0.7, color: "rgba(248,241,229,0.68)", lineHeight: 1.7 }}
              >
                Compare both developments in the interactive portfolio, then
                speak with the team when you are ready for a site visit.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Button
                component="a"
                href="#contact"
                fullWidth
                variant="contained"
                endIcon={<ArrowOutwardRoundedIcon />}
                sx={{
                  bgcolor: "#d8c39c",
                  color: "#173a2f",
                  borderRadius: 99,
                  px: 3,
                  py: 1.3,
                  fontWeight: 800,
                  textTransform: "none",
                  boxShadow: "none",
                  "&:hover": { bgcolor: "#e6d5b4" },
                }}
              >
                Request a callback
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default FeaturedProjects;
