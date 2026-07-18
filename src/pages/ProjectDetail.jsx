import { useEffect, useMemo, useRef, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Container,
  Dialog,
  Grid,
  IconButton,
  ImageList,
  ImageListItem,
  Link,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";

import { projectGridContent } from "../locales/en";
import NotFound from "./NotFound";
import { optimizeMediaUrl } from "../utils/media";

const { projects, labels } = projectGridContent;
const LIGHTBOX_IMAGE_WIDTH = 1800;

const fallbackHero =
  "linear-gradient(135deg, #102e25 0%, #28634e 52%, #d9c394 100%)";

const ProjectDetail = () => {
  const { projectId } = useParams();
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isMobile = useMediaQuery("(max-width:599.95px)");
  const isTablet = useMediaQuery("(max-width:899.95px)");

  const project = useMemo(
    () => projects.find((item) => item.id === projectId),
    [projectId],
  );

  const relatedProjects = useMemo(
    () => projects.filter((item) => item.id !== projectId).slice(0, 2),
    [projectId],
  );

  const galleryImages = useMemo(
    () => project?.gallery?.images?.filter(Boolean) ?? [],
    [project],
  );

  const galleryVideo = project?.gallery?.video || "";
  const thumbnailUrl = project?.thumbnail
    ? optimizeMediaUrl(project.thumbnail, { width: 720 })
    : "";
  const videoPoster = project?.thumbnail
    ? optimizeMediaUrl(project.thumbnail, { width: 1920, quality: "auto:good" })
    : undefined;
  const videoSrc = galleryVideo
    ? optimizeMediaUrl(galleryVideo, { width: 1920, quality: "auto:good" })
    : "";
  const galleryColumns = isMobile ? 1 : isTablet ? 2 : 3;
  const galleryImageWidth = galleryColumns === 1 ? 1200 : 800;

  // Stable URLs so grid, lightbox, and thumbs share cache entries.
  const galleryItems = useMemo(
    () =>
      galleryImages.map((src) => ({
        src,
        gridSrc: optimizeMediaUrl(src, { width: galleryImageWidth }),
        fullSrc: optimizeMediaUrl(src, {
          width: LIGHTBOX_IMAGE_WIDTH,
          quality: "auto:good",
        }),
      })),
    [galleryImages, galleryImageWidth],
  );

  useEffect(() => {
    const hero = heroRef.current;
    const video = videoRef.current;
    if (!hero || !video || !videoSrc) return undefined;

    let attached = false;

    const releaseVideo = () => {
      video.pause();
      if (attached) {
        video.removeAttribute("src");
        video.load();
        attached = false;
      }
    };

    const ensureSource = () => {
      if (attached) return;
      video.src = videoSrc;
      video.load();
      attached = true;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          ensureSource();
          if (!reduceMotion) {
            video.play().catch(() => {});
          }
          return;
        }

        video.pause();
        if (entry.intersectionRatio === 0) {
          releaseVideo();
        }
      },
      { threshold: [0, 0.2, 0.5] },
    );

    observer.observe(hero);

    return () => {
      observer.disconnect();
      releaseVideo();
    };
  }, [videoSrc, reduceMotion, projectId]);

  // Warm the HTTP cache once so lightbox clicks don't re-fetch.
  useEffect(() => {
    if (!galleryItems.length) return undefined;

    let cancelled = false;
    let idleId;
    let timeoutId;
    const preloaded = [];

    const preload = () => {
      if (cancelled) return;
      galleryItems.forEach(({ fullSrc }) => {
        const img = new Image();
        img.decoding = "async";
        img.src = fullSrc;
        preloaded.push(img);
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(preload, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(preload, 350);
    }

    return () => {
      cancelled = true;
      if (idleId != null) window.cancelIdleCallback?.(idleId);
      if (timeoutId != null) window.clearTimeout(timeoutId);
      preloaded.forEach((img) => {
        img.onload = null;
        img.onerror = null;
        img.src = "";
      });
    };
  }, [galleryItems]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    videoRef.current?.pause();

    const total = galleryItems.length;
    if (!total) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxIndex((current) =>
          current === null ? 0 : (current + 1) % total,
        );
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxIndex((current) =>
          current === null ? total - 1 : (current - 1 + total) % total,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [galleryItems.length, lightboxIndex]);

  const lightboxOpen =
    lightboxIndex !== null && lightboxIndex < galleryItems.length;

  if (!project) {
    return <NotFound project />;
  }

  const hasGallery = galleryItems.length > 0;
  const hasBrochure = Boolean(project.brochureUrl);
  const hasMasterPlan = Boolean(project.masterPlanUrl);
  const hasDocuments = hasBrochure || hasMasterPlan;

  return (
    <>
      <Box
        component="main"
        ref={pageRef}
        sx={{
          background:
            "radial-gradient(circle at 12% 0%, rgba(31,79,63,0.07), transparent 36%), linear-gradient(180deg, #fbf8f1 0%, #f0e8db 100%)",
        }}
      >
        <Box
          ref={heroRef}
          sx={{
            position: "relative",
            minHeight: "100svh",
            overflow: "hidden",
            color: "#fffaf2",
            backgroundColor: "#173a2f",
            backgroundImage: fallbackHero,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {galleryVideo && (
            <Box
              component="video"
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              poster={videoPoster}
              aria-label={`${project.title} project film`}
              sx={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          )}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              background: galleryVideo
                ? "linear-gradient(180deg, rgba(7,27,21,0.22) 0%, rgba(7,27,21,0.18) 45%, rgba(7,27,21,0.55) 100%)"
                : "linear-gradient(135deg, rgba(7,27,21,0.06), rgba(7,27,21,0.4))",
              pointerEvents: "none",
            }}
          />
          <Container
            maxWidth="lg"
            sx={{
              position: "relative",
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              minHeight: "100svh",
              pt: { xs: 12, md: 15 },
              pb: { xs: 7, md: 9 },
            }}
          >
            <Breadcrumbs
              data-hero-item
              aria-label="breadcrumb"
              sx={{
                mb: 2.5,
                "& .MuiBreadcrumbs-separator": {
                  color: "rgba(255,250,242,0.45)",
                },
              }}
            >
              <Link
                component={RouterLink}
                to="/"
                underline="hover"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  color: "rgba(255,250,242,0.72)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                }}
              >
                <HomeOutlinedIcon sx={{ fontSize: 16 }} />
                Home
              </Link>
              <Link
                component={RouterLink}
                to="/#portfolio"
                underline="hover"
                sx={{
                  color: "rgba(255,250,242,0.72)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                }}
              >
                Portfolio
              </Link>
              <Typography
                sx={{ color: "#d8c39c", fontSize: "0.82rem", fontWeight: 700 }}
              >
                {project.title}
              </Typography>
            </Breadcrumbs>

            <Stack
              data-hero-item
              direction="row"
              spacing={1}
              useFlexGap
              flexWrap="wrap"
              sx={{ mb: 1.5 }}
            >
              <Chip
                label={project.status}
                size="small"
                sx={{
                  bgcolor: "rgba(255,250,242,0.92)",
                  color: "primary.main",
                  fontWeight: 800,
                }}
              />
              <Chip
                label={project.type}
                size="small"
                variant="outlined"
                sx={{
                  color: "#fffaf2",
                  borderColor: "rgba(255,255,255,0.35)",
                }}
              />
            </Stack>

            <Typography
              data-hero-item
              component="h1"
              sx={{
                maxWidth: "13ch",
                fontFamily: '"Manrope", sans-serif',
                fontSize: {
                  xs: "2.2rem",
                  sm: "3rem",
                  md: "clamp(3.2rem, 5vw, 4.6rem)",
                },
                fontWeight: 600,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
              }}
            >
              {project.title}
            </Typography>

            <Stack
              data-hero-item
              direction="row"
              spacing={0.6}
              alignItems="center"
              sx={{ mt: 1.5 }}
            >
              <LocationOnOutlinedIcon sx={{ fontSize: 18, opacity: 0.8 }} />
              <Typography
                sx={{ color: "rgba(255,250,242,0.82)", fontWeight: 700 }}
              >
                {project.region}
              </Typography>
            </Stack>
            <Stack
              data-hero-item
              direction="row"
              alignItems="center"
              spacing={1.2}
              sx={{ mt: { xs: 4, md: 5 }, width: "fit-content" }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 52,
                  border: "1px solid rgba(255,250,242,0.45)",
                  borderRadius: 99,
                  display: "flex",
                  justifyContent: "center",
                  pt: 1,
                }}
              >
                <Box
                  sx={{
                    width: 4,
                    height: 9,
                    borderRadius: 99,
                    bgcolor: "#d8c39c",
                    animation: "projectScrollCue 1.8s ease-in-out infinite",
                    "@keyframes projectScrollCue": {
                      "0%, 100%": { transform: "translateY(0)", opacity: 0.55 },
                      "50%": { transform: "translateY(18px)", opacity: 1 },
                    },
                  }}
                />
              </Box>
              <Typography
                variant="caption"
                sx={{
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  opacity: 0.72,
                }}
              >
                Wander through the details
              </Typography>
            </Stack>
          </Container>
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              bottom: -1,
              left: 0,
              zIndex: 4,
              width: "100%",
              height: { xs: 28, md: 52 },
              bgcolor: "#fbf8f1",
              clipPath: "ellipse(58% 48% at 50% 100%)",
            }}
          />
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
          <Box
            data-reveal
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              gap: { xs: 2, md: 3 },
              mb: { xs: 3.5, md: 5 },
              p: { xs: 1.4, md: 1.8 },
              border: "1px solid rgba(31,79,63,0.12)",
              borderRadius: "20px 48px 20px 20px",
              bgcolor: "rgba(255,250,242,0.76)",
            }}
          >
            <Box
              role={thumbnailUrl ? "img" : undefined}
              aria-label={
                thumbnailUrl ? `${project.title} thumbnail` : undefined
              }
              sx={{
                flex: "0 0 auto",
                width: { xs: "100%", sm: 210, md: 260 },
                height: { xs: 180, sm: 150, md: 175 },
                borderRadius: "14px 40px 14px 14px",
                background: thumbnailUrl
                  ? `url(${thumbnailUrl}) center / cover`
                  : "linear-gradient(145deg, #d8c39c, #39705d 58%, #102e25)",
                boxShadow: "0 14px 32px rgba(31,79,63,0.16)",
              }}
            />
            <Box sx={{ px: { xs: 0.5, md: 1 }, py: { xs: 0.5, sm: 1 } }}>
              <Typography
                variant="overline"
                sx={{
                  color: "#9a7843",
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                Project snapshot
              </Typography>
              <Typography
                sx={{
                  mt: 0.5,
                  maxWidth: "46ch",
                  color: "primary.main",
                  fontSize: { xs: "1.2rem", md: "1.45rem" },
                  fontWeight: 750,
                  lineHeight: 1.35,
                }}
              >
                {project.summary}
              </Typography>
            </Box>
          </Box>

          <Stack
            data-reveal
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            gap={1.5}
            sx={{ mb: { xs: 3, md: 4 } }}
          >
            <Button
              component={RouterLink}
              to="/#portfolio"
              startIcon={<ArrowBackRoundedIcon />}
              sx={{
                alignSelf: { xs: "flex-start", sm: "center" },
                color: "primary.main",
                fontWeight: 700,
                textTransform: "none",
              }}
            >
              {labels.backToPortfolio}
            </Button>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              {hasBrochure && (
                <Button
                  component="a"
                  href={project.brochureUrl}
                  download
                  variant="contained"
                  startIcon={<DownloadRoundedIcon />}
                  sx={{
                    borderRadius: 99,
                    textTransform: "none",
                    boxShadow: "none",
                  }}
                >
                  {project.brochureLabel}
                </Button>
              )}
              <Button
                component={RouterLink}
                to="/#contact"
                variant="outlined"
                endIcon={<ArrowOutwardRoundedIcon />}
                sx={{ borderRadius: 99, textTransform: "none" }}
              >
                {labels.enquire}
              </Button>
            </Stack>
          </Stack>

          <Grid container spacing={{ xs: 3, md: 5 }}>
            <Grid size={{ xs: 12, md: 7.5 }}>
              <Stack spacing={{ xs: 3, md: 4.5 }}>
                <Box
                  data-reveal
                  data-tilt
                  sx={{
                    p: { xs: 2.2, md: 3.2 },
                    borderRadius: {
                      xs: "24px 24px 48px 24px",
                      md: "32px 32px 72px 32px",
                    },
                    border: "1px solid rgba(31,79,63,0.14)",
                    bgcolor: "rgba(255,250,242,0.88)",
                    boxShadow: "0 18px 50px rgba(31,79,63,0.08)",
                  }}
                >
                  <Typography
                    variant="overline"
                    sx={{
                      color: "primary.main",
                      fontWeight: 800,
                      letterSpacing: 1.3,
                    }}
                  >
                    {labels.overview}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 1,
                      color: "text.secondary",
                      fontWeight: 700,
                      lineHeight: 1.6,
                    }}
                  >
                    {project.location}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 2,
                      color: "text.primary",
                      fontSize: { xs: "1.02rem", md: "1.1rem" },
                      lineHeight: 1.8,
                    }}
                  >
                    {project.description}
                  </Typography>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                      },
                      gap: 1.2,
                      mt: 3,
                    }}
                  >
                    {[
                      project.reference
                        ? {
                            label: "Project reference",
                            value: project.reference,
                          }
                        : null,
                      { label: "Units", value: project.units },
                      { label: "Area", value: project.area },
                      { label: "Status", value: project.status },
                      { label: "Type", value: project.type },
                    ]
                      .filter(Boolean)
                      .map((item, index) => (
                        <Box
                          key={item.label}
                          sx={{
                            p: 1.6,
                            borderRadius:
                              index % 2
                                ? "28px 12px 28px 12px"
                                : "12px 28px 12px 28px",
                            bgcolor:
                              index % 3 === 0
                                ? "rgba(216,195,156,0.25)"
                                : "rgba(31,79,63,0.06)",
                            transition:
                              "transform 220ms ease, background-color 220ms ease",
                            "&:hover": {
                              transform: `translateY(-4px) rotate(${index % 2 ? 1 : -1}deg)`,
                              bgcolor: "rgba(216,195,156,0.32)",
                            },
                          }}
                        >
                          <Typography
                            variant="caption"
                            sx={{
                              color: "text.secondary",
                              fontWeight: 800,
                              letterSpacing: 0.8,
                              textTransform: "uppercase",
                            }}
                          >
                            {item.label}
                          </Typography>
                          <Typography
                            sx={{
                              mt: 0.4,
                              color: "primary.main",
                              fontWeight: 800,
                              lineHeight: 1.35,
                            }}
                          >
                            {item.value}
                          </Typography>
                        </Box>
                      ))}
                  </Box>
                </Box>

                <Box data-reveal>
                  <Typography
                    variant="overline"
                    sx={{
                      color: "primary.main",
                      fontWeight: 800,
                      letterSpacing: 1.3,
                    }}
                  >
                    {labels.highlights}
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                      },
                      gap: 1.2,
                      mt: 1.5,
                      mb: 0,
                      p: 0,
                      listStyle: "none",
                    }}
                  >
                    {project.highlights.map((highlight, index) => (
                      <Box
                        component="li"
                        key={highlight}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.4,
                          p: 1.5,
                          borderRadius:
                            index % 2
                              ? "14px 28px 14px 28px"
                              : "28px 14px 28px 14px",
                          bgcolor: "rgba(255,250,242,0.78)",
                          border: "1px solid rgba(31,79,63,0.1)",
                          transition: "transform 220ms ease",
                          "&:hover": { transform: "translateX(5px)" },
                        }}
                      >
                        <Box
                          sx={{
                            flex: "0 0 auto",
                            width: 30,
                            height: 30,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: "50%",
                            bgcolor: index % 2 ? "#d8c39c" : "primary.main",
                            color: index % 2 ? "primary.main" : "#fffaf2",
                            fontSize: "0.75rem",
                            fontWeight: 900,
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </Box>
                        <Typography
                          sx={{ color: "text.secondary", lineHeight: 1.5 }}
                        >
                          {highlight}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                {project.amenities.length > 0 && (
                  <Box data-reveal>
                    <Typography
                      variant="overline"
                      sx={{
                        color: "primary.main",
                        fontWeight: 800,
                        letterSpacing: 1.3,
                      }}
                    >
                      {labels.amenities}
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      useFlexGap
                      flexWrap="wrap"
                      sx={{ mt: 1.5 }}
                    >
                      {project.amenities.map((amenity) => (
                        <Chip
                          key={amenity}
                          label={amenity}
                          sx={{
                            bgcolor: "rgba(255,250,242,0.9)",
                            border: "1px solid rgba(31,79,63,0.14)",
                            fontWeight: 600,
                            transition:
                              "transform 180ms ease, background-color 180ms ease",
                            "&:nth-of-type(odd)": {
                              transform: "rotate(-1deg)",
                            },
                            "&:nth-of-type(even)": {
                              transform: "rotate(1deg)",
                            },
                            "&:hover": {
                              transform: "translateY(-3px) rotate(0deg)",
                              bgcolor: "rgba(216,195,156,0.24)",
                            },
                          }}
                        />
                      ))}
                    </Stack>
                  </Box>
                )}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 4.5 }}>
              <Box
                data-reveal
                sx={{
                  position: { xs: "relative", md: "sticky" },
                  top: { md: 96 },
                  p: { xs: 2.2, md: 3 },
                  borderRadius: {
                    xs: "28px 28px 56px 28px",
                    md: "36px 36px 76px 36px",
                  },
                  border: "1px solid rgba(31,79,63,0.14)",
                  bgcolor: "#173a2f",
                  color: "#fffaf2",
                  overflow: "hidden",
                  boxShadow: "0 24px 60px rgba(23,58,47,0.18)",
                }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    right: -28,
                    top: -32,
                    width: 110,
                    height: 110,
                    borderRadius: "50%",
                    border: "18px solid rgba(216,195,156,0.1)",
                  }}
                />
                <Typography
                  variant="overline"
                  sx={{ color: "#d8c39c", fontWeight: 800, letterSpacing: 1.3 }}
                >
                  {hasDocuments ? labels.documents : "Come see it in person"}
                </Typography>
                <Typography
                  sx={{
                    position: "relative",
                    mt: 1,
                    mb: 2.5,
                    maxWidth: "32ch",
                    lineHeight: 1.65,
                    opacity: 0.78,
                  }}
                >
                  {hasDocuments
                    ? "Explore the available project documents, or speak with the team about a site visit."
                    : "Project documents are not available yet. Speak with our team and plan a guided site visit."}
                </Typography>

                <Stack spacing={1.2} sx={{ position: "relative" }}>
                  {hasBrochure && (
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
                        py: 1.2,
                        bgcolor: "#d8c39c",
                        color: "#173a2f",
                        fontWeight: 800,
                        textTransform: "none",
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "#e6d5b4",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      {project.brochureLabel}
                    </Button>
                  )}
                  {hasMasterPlan && (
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
                        py: 1.15,
                        borderColor: "rgba(255,255,255,0.28)",
                        color: "#fffaf2",
                        textTransform: "none",
                        "&:hover": {
                          borderColor: "#d8c39c",
                          bgcolor: "rgba(255,255,255,0.06)",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      {project.masterPlanLabel}
                    </Button>
                  )}
                  <Button
                    component={RouterLink}
                    to="/#contact"
                    fullWidth
                    variant="text"
                    endIcon={<ArrowOutwardRoundedIcon />}
                    sx={{
                      mt: 0.5,
                      color: "#d8c39c",
                      fontWeight: 800,
                      textTransform: "none",
                    }}
                  >
                    {labels.enquire}
                  </Button>
                </Stack>

                <Stack
                  direction="row"
                  spacing={0.8}
                  useFlexGap
                  flexWrap="wrap"
                  sx={{ mt: 3 }}
                >
                  {project.quickFacts.map((fact) => (
                    <Chip
                      key={fact}
                      label={fact}
                      size="small"
                      variant="outlined"
                      sx={{
                        color: "#fffaf2",
                        borderColor: "rgba(255,255,255,0.22)",
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Grid>
          </Grid>

          <Box
            data-reveal
            id="gallery"
            sx={{
              mt: { xs: 5, md: 8 },
              scrollMarginTop: { xs: 88, md: 100 },
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "flex-end" }}
              justifyContent="space-between"
              gap={1.5}
              sx={{ mb: { xs: 2, md: 2.5 } }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.main",
                    fontWeight: 800,
                    letterSpacing: 1.3,
                  }}
                >
                  {labels.gallery}
                </Typography>
                <Typography
                  sx={{
                    mt: 0.6,
                    maxWidth: "36ch",
                    color: "text.secondary",
                    fontSize: { xs: "1rem", md: "1.08rem" },
                    lineHeight: 1.55,
                  }}
                >
                  {hasGallery
                    ? "A visual walk through the project spaces and surroundings."
                    : labels.galleryEmpty}
                </Typography>
              </Box>
              {hasGallery && (
                <Typography
                  sx={{
                    color: "primary.main",
                    fontSize: "0.82rem",
                    fontWeight: 800,
                  }}
                >
                  {galleryItems.length}{" "}
                  {galleryItems.length === 1 ? "image" : "images"}
                </Typography>
              )}
            </Stack>

            {hasGallery ? (
              <ImageList
                variant="masonry"
                cols={galleryColumns}
                gap={12}
                sx={{
                  m: 0,
                  overflow: "visible",
                }}
              >
                {galleryItems.map((item, index) => (
                    <ImageListItem
                      key={`${item.src}-${index}`}
                      component="button"
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Enlarge ${project.title} gallery image ${index + 1}`}
                      sx={{
                        appearance: "none",
                        p: 0,
                        border: 0,
                        cursor: "zoom-in",
                        width: "100%",
                        minWidth: 0,
                        borderRadius:
                          index % 3 === 0
                            ? "24px 10px 24px 10px"
                            : index % 3 === 1
                              ? "10px 24px 10px 24px"
                              : 2.5,
                        display: "block",
                        overflow: "hidden",
                        bgcolor: "rgba(31,79,63,0.08)",
                        boxShadow: "0 12px 30px rgba(31,79,63,0.08)",
                        transition:
                          "transform 280ms ease, box-shadow 280ms ease",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          boxShadow: "0 20px 44px rgba(31,79,63,0.16)",
                          "& img": { transform: "scale(1.05)" },
                        },
                        "&:focus-visible": {
                          outline: "3px solid",
                          outlineColor: "primary.main",
                          outlineOffset: 3,
                        },
                      }}
                    >
                      <img
                        src={item.gridSrc}
                        alt={`${project.title} gallery ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: "100%",
                          height: "auto",
                          display: "block",
                          transition: "transform 500ms ease",
                        }}
                      />
                    </ImageListItem>
                  ))}
              </ImageList>
            ) : (
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  gap: 1,
                  minHeight: 200,
                  p: 3,
                  borderRadius: "24px 24px 48px 24px",
                  border: "1px dashed rgba(31,79,63,0.25)",
                  bgcolor: "rgba(255,250,242,0.65)",
                  textAlign: "center",
                }}
              >
                <PlayCircleOutlineRoundedIcon
                  sx={{ color: "primary.main", fontSize: 36 }}
                />
                <Typography sx={{ color: "text.secondary", maxWidth: "36ch" }}>
                  {labels.galleryEmpty}
                </Typography>
              </Box>
            )}
          </Box>

          {relatedProjects.length > 0 && (
            <Box data-reveal sx={{ mt: { xs: 5, md: 8 } }}>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                  letterSpacing: 1.3,
                }}
              >
                {labels.otherProjects}
              </Typography>
              <Grid container spacing={2} sx={{ mt: 0.5 }}>
                {relatedProjects.map((item) => (
                  <Grid key={item.id} size={{ xs: 12, sm: 6 }}>
                    <Box
                      component={RouterLink}
                      to={`/projects/${item.id}`}
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                        minHeight: 220,
                        p: 2.5,
                        borderRadius: 3,
                        color: "#fffaf2",
                        textDecoration: "none",
                        backgroundColor: "#173a2f",
                        backgroundImage: item.thumbnail
                          ? `linear-gradient(180deg, rgba(7,27,21,0.2) 0%, rgba(7,27,21,0.82) 100%), url(${optimizeMediaUrl(item.thumbnail, { width: 640 })})`
                          : fallbackHero,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        transform: "rotate(-0.6deg)",
                        transition:
                          "transform 280ms ease, border-radius 280ms ease",
                        "&:hover": {
                          transform: "translateY(-6px) rotate(0deg)",
                          borderRadius: "42px 18px 42px 18px",
                        },
                      }}
                    >
                      <Chip
                        label={item.status}
                        size="small"
                        sx={{
                          alignSelf: "flex-start",
                          mb: 1.2,
                          bgcolor: "rgba(255,250,242,0.92)",
                          color: "primary.main",
                          fontWeight: 800,
                        }}
                      />
                      <Typography
                        sx={{
                          fontFamily: '"Manrope", sans-serif',
                          fontSize: "1.45rem",
                          fontWeight: 600,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ mt: 0.5, opacity: 0.8 }}
                      >
                        {item.region}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Container>
      </Box>
      {lightboxOpen ? (
        <Dialog
          open
          onClose={() => setLightboxIndex(null)}
          fullScreen
          TransitionProps={{ timeout: reduceMotion ? 0 : 220 }}
          aria-label={`${project.title} gallery viewer`}
          slotProps={{
            backdrop: {
              sx: { bgcolor: "rgba(0,0,0,0.88)" },
            },
            paper: {
              sx: {
                bgcolor: "#050505",
                backgroundImage: "none",
                overflow: "hidden",
              },
            },
          }}
        >
        <Box
          sx={{
            position: "relative",
            display: "grid",
            gridTemplateRows: "auto 1fr auto",
            width: "100%",
            height: "100%",
            color: "#fffaf2",
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{
              px: { xs: 2, md: 3 },
              py: { xs: 1.5, md: 2 },
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography
                noWrap
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "0.95rem", md: "1rem" },
                }}
              >
                {project.title}
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255,250,242,0.62)",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                }}
              >
                {`${lightboxIndex + 1} / ${galleryItems.length}`}
              </Typography>
            </Box>
            <IconButton
              aria-label="Close gallery"
              onClick={() => setLightboxIndex(null)}
              sx={{
                color: "#fffaf2",
                bgcolor: "rgba(255,255,255,0.08)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.16)" },
              }}
            >
              <CloseRoundedIcon />
            </IconButton>
          </Stack>

          <Box
            sx={{
              position: "relative",
              display: "grid",
              placeItems: "center",
              minHeight: 0,
              px: { xs: 1.5, sm: 7, md: 10 },
              py: { xs: 2, md: 3 },
            }}
          >
            {galleryItems.length > 1 && (
              <>
                <IconButton
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxIndex(
                      (current) =>
                        ((current ?? 0) - 1 + galleryItems.length) %
                        galleryItems.length,
                    )
                  }
                  sx={{
                    position: "absolute",
                    left: { xs: 8, md: 20 },
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 2,
                    width: { xs: 40, md: 48 },
                    height: { xs: 40, md: 48 },
                    color: "#fffaf2",
                    bgcolor: "rgba(255,255,255,0.1)",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                  }}
                >
                  <ChevronLeftRoundedIcon />
                </IconButton>
                <IconButton
                  aria-label="Next image"
                  onClick={() =>
                    setLightboxIndex(
                      (current) => ((current ?? 0) + 1) % galleryItems.length,
                    )
                  }
                  sx={{
                    position: "absolute",
                    right: { xs: 8, md: 20 },
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 2,
                    width: { xs: 40, md: 48 },
                    height: { xs: 40, md: 48 },
                    color: "#fffaf2",
                    bgcolor: "rgba(255,255,255,0.1)",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                  }}
                >
                  <ChevronRightRoundedIcon />
                </IconButton>
              </>
            )}

            {/* All full images stay mounted while open — next/prev hits cache. */}
            {galleryItems.map((item, index) => {
              const isActive = lightboxIndex === index;
              return (
                <Box
                  key={item.fullSrc}
                  component="img"
                  src={item.fullSrc}
                  alt={`${project.title} gallery ${index + 1}`}
                  decoding="async"
                  draggable={false}
                  sx={{
                    display: isActive ? "block" : "none",
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                    userSelect: "none",
                  }}
                />
              );
            })}
          </Box>

          {galleryItems.length > 1 && (
            <Stack
              direction="row"
              spacing={1}
              sx={{
                justifyContent: "center",
                overflowX: "auto",
                px: 2,
                py: 1.5,
                borderTop: "1px solid rgba(255,255,255,0.08)",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": { display: "none" },
              }}
            >
              {galleryItems.map((item, index) => {
                const isActive = index === lightboxIndex;
                return (
                  <Box
                    key={`${item.src}-thumb-${index}`}
                    component="button"
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Show image ${index + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    sx={{
                      appearance: "none",
                      flex: "0 0 auto",
                      width: 64,
                      height: 48,
                      p: 0,
                      border: isActive
                        ? "2px solid #d8c39c"
                        : "2px solid transparent",
                      borderRadius: 1.2,
                      overflow: "hidden",
                      cursor: "pointer",
                      opacity: isActive ? 1 : 0.55,
                      transition: "opacity 200ms ease, border-color 200ms ease",
                      bgcolor: "rgba(255,255,255,0.08)",
                      "&:hover": { opacity: 1 },
                    }}
                  >
                    <Box
                      component="img"
                      src={item.gridSrc}
                      alt=""
                      decoding="async"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </Box>
                );
              })}
            </Stack>
          )}
        </Box>
        </Dialog>
      ) : null}
    </>
  );
};

export default ProjectDetail;
