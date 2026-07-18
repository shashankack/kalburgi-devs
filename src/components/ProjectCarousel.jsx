import { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import gsap from "gsap";
import { projectCarouselContent } from "../locales/en";

const AUTOPLAY_MS = 6500;

const ProjectCarousel = ({
  items = projectCarouselContent.projects,
  labels = projectCarouselContent.labels,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const carouselRef = useRef(null);
  const panelRef = useRef(null);
  const contentRef = useRef(null);

  const visibleIndex = Math.min(activeIndex, Math.max(items.length - 1, 0));
  const current = items[visibleIndex];
  const hasMultipleProjects = items.length > 1;

  const selectProject = useCallback(
    (index) => {
      if (!items.length) return;
      setActiveIndex((index + items.length) % items.length);
    },
    [items.length],
  );

  const showPrevious = useCallback(
    () => selectProject(visibleIndex - 1),
    [selectProject, visibleIndex],
  );

  const showNext = useCallback(
    () => selectProject(visibleIndex + 1),
    [selectProject, visibleIndex],
  );

  useEffect(() => {
    if (!current || reduceMotion) return undefined;

    const context = gsap.context(() => {
      const animatedItems =
        contentRef.current?.querySelectorAll("[data-project-copy]");
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline.fromTo(
        panelRef.current,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.5 },
      );

      if (animatedItems?.length) {
        timeline.fromTo(
          animatedItems,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.055,
          },
          "<0.08",
        );
      }
    }, panelRef);

    return () => context.revert();
  }, [current, reduceMotion, visibleIndex]);

  useEffect(() => {
    if (
      isPaused ||
      reduceMotion ||
      !hasMultipleProjects ||
      !items.length
    ) {
      return undefined;
    }

    const timer = window.setTimeout(showNext, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [
    hasMultipleProjects,
    isPaused,
    items.length,
    reduceMotion,
    showNext,
    visibleIndex,
  ]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  if (!current) return null;

  return (
    <Box
      ref={carouselRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.carousel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      sx={{
        outline: "none",
        "&:focus-visible": {
          boxShadow: "0 0 0 3px rgba(31,79,63,0.22)",
          borderRadius: 4,
        },
      }}
    >
      <Box
        ref={panelRef}
        aria-live="polite"
        aria-atomic="true"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(300px, 0.88fr) 1.12fr" },
          minHeight: { md: 520 },
          overflow: "hidden",
          border: "1px solid rgba(31,79,63,0.16)",
          borderRadius: { xs: 3, md: 4 },
          backgroundColor: "background.paper",
          boxShadow: "0 24px 60px rgba(35,48,41,0.12)",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: { xs: 280, sm: 340, md: "100%" },
            p: { xs: 2.5, sm: 3.5, md: 4 },
            color: "#fffaf2",
            backgroundColor: "#173a2f",
            backgroundImage: current.thumbnail
              ? `url(${current.thumbnail})`
              : "linear-gradient(135deg, #102e25 0%, #28634e 52%, #d9c394 100%)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            isolation: "isolate",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              zIndex: -1,
              background:
                "radial-gradient(circle at 84% 10%, rgba(255,255,255,0.2), transparent 38%), linear-gradient(180deg, transparent 30%, rgba(8,31,24,0.55) 100%)",
            },
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Chip
              label={current.status}
              size="small"
              sx={{
                bgcolor: "rgba(255,250,242,0.92)",
                color: "primary.main",
                fontWeight: 800,
              }}
            />
            <Typography
              variant="overline"
              sx={{ color: "rgba(255,255,255,0.78)", letterSpacing: 1.5 }}
            >
              {String(visibleIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </Typography>
          </Stack>

          <Box>
            <Typography
              variant="overline"
              sx={{ color: "rgba(255,255,255,0.76)", letterSpacing: 1.35 }}
            >
              {current.type}
            </Typography>
            <Typography
              component="h3"
              sx={{
                mt: 0.6,
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 600,
                fontSize: { xs: "2rem", sm: "2.55rem", md: "3rem" },
                lineHeight: 1.05,
              }}
            >
              {current.title}
            </Typography>
            <Typography
              sx={{
                mt: 1,
                color: "rgba(255,255,255,0.82)",
                fontWeight: 700,
              }}
            >
              {current.region}
            </Typography>
          </Box>
        </Box>

        <Stack
          ref={contentRef}
          spacing={{ xs: 2.3, md: 2.8 }}
          sx={{ p: { xs: 2.5, sm: 3.5, md: 5 } }}
        >
          <Box data-project-copy>
            <Stack direction="row" spacing={0.8} alignItems="flex-start">
              <LocationOnOutlinedIcon
                sx={{ color: "primary.main", fontSize: 20, mt: 0.15 }}
              />
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", fontWeight: 700, lineHeight: 1.6 }}
              >
                {current.location}
              </Typography>
            </Stack>
          </Box>

          <Typography
            data-project-copy
            sx={{
              color: "text.primary",
              fontSize: { xs: "1.04rem", md: "1.14rem" },
              lineHeight: 1.75,
            }}
          >
            {current.description}
          </Typography>

          <Box
            data-project-copy
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 1,
            }}
          >
            {[current.units, current.area].map((fact) => (
              <Box
                key={fact}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  backgroundColor: "rgba(216,195,156,0.24)",
                }}
              >
                <Typography
                  sx={{
                    color: "primary.main",
                    fontSize: { xs: "0.86rem", sm: "0.94rem" },
                    fontWeight: 800,
                  }}
                >
                  {fact}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box data-project-copy>
            <Typography
              variant="overline"
              sx={{ color: "primary.main", fontWeight: 800, letterSpacing: 1.15 }}
            >
              {labels.highlights}
            </Typography>
            <Box
              component="ul"
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                gap: 1,
                p: 0,
                mt: 1,
                mb: 0,
                listStyle: "none",
              }}
            >
              {current.highlights.map((highlight) => (
                <Typography
                  component="li"
                  variant="body2"
                  key={highlight}
                  sx={{
                    position: "relative",
                    pl: 2,
                    color: "text.secondary",
                    lineHeight: 1.55,
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: "0.62em",
                      left: 0,
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      bgcolor: "primary.main",
                    },
                  }}
                >
                  {highlight}
                </Typography>
              ))}
            </Box>
          </Box>

          <Box data-project-copy sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography
              variant="overline"
              sx={{ color: "primary.main", fontWeight: 800, letterSpacing: 1.15 }}
            >
              {labels.amenities}
            </Typography>
            <Stack direction="row" spacing={0.8} useFlexGap flexWrap="wrap" sx={{ mt: 1 }}>
              {current.amenities.map((amenity) => (
                <Chip
                  key={amenity}
                  label={amenity}
                  size="small"
                  variant="outlined"
                  sx={{ borderColor: "rgba(31,79,63,0.22)" }}
                />
              ))}
            </Stack>
          </Box>

          <Stack
            data-project-copy
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{ mt: "auto !important" }}
          >
            <Button
              component="a"
              href={current.brochureUrl}
              download
              variant="contained"
              startIcon={<DownloadRoundedIcon />}
              sx={{
                borderRadius: 99,
                px: 2.4,
                textTransform: "none",
                boxShadow: "none",
              }}
            >
              {current.brochureLabel}
            </Button>
            <Button
              component="a"
              href={current.masterPlanUrl}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              startIcon={<DescriptionOutlinedIcon />}
              sx={{ borderRadius: 99, px: 2.4, textTransform: "none" }}
            >
              {current.masterPlanLabel}
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Stack
        direction={{ xs: "column", md: "row" }}
        alignItems={{ xs: "stretch", md: "center" }}
        justifyContent="space-between"
        gap={2}
        sx={{ pt: { xs: 2, md: 2.5 }, px: { xs: 0.5, md: 1 } }}
      >
        <Stack
          direction="row"
          role="tablist"
          aria-label={labels.carousel}
          spacing={1}
          sx={{ minWidth: 0, overflowX: "auto", pb: 0.5 }}
        >
          {items.map((project, index) => {
            const isActive = index === visibleIndex;

            return (
              <Button
                key={project.id ?? project.title}
                role="tab"
                aria-selected={isActive}
                aria-label={`${labels.selectProject} ${project.title}`}
                onClick={() => selectProject(index)}
                sx={{
                  flex: "0 0 auto",
                  minWidth: 0,
                  px: 1.6,
                  py: 0.85,
                  borderRadius: 99,
                  color: isActive ? "#fffaf2" : "text.secondary",
                  bgcolor: isActive ? "primary.main" : "transparent",
                  border: "1px solid",
                  borderColor: isActive ? "primary.main" : "rgba(31,79,63,0.18)",
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: isActive ? "primary.main" : "rgba(31,79,63,0.06)",
                  },
                }}
              >
                {project.title}
              </Button>
            );
          })}
        </Stack>

        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={0.5}>
          <IconButton
            onClick={showPrevious}
            disabled={!hasMultipleProjects}
            aria-label={labels.previous}
            sx={{ border: "1px solid rgba(31,79,63,0.2)" }}
          >
            <ArrowBackRoundedIcon />
          </IconButton>
          {!reduceMotion && hasMultipleProjects && (
            <IconButton
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? labels.resume : labels.pause}
            >
              {isPaused ? <PlayArrowRoundedIcon /> : <PauseRoundedIcon />}
            </IconButton>
          )}
          <IconButton
            onClick={showNext}
            disabled={!hasMultipleProjects}
            aria-label={labels.next}
            sx={{ border: "1px solid rgba(31,79,63,0.2)" }}
          >
            <ArrowForwardRoundedIcon />
          </IconButton>
        </Stack>
      </Stack>

      {!reduceMotion && hasMultipleProjects && (
        <LinearProgress
          key={`${visibleIndex}-${isPaused}`}
          variant="determinate"
          value={isPaused ? 0 : 100}
          aria-hidden="true"
          sx={{
            mt: 1.5,
            height: 2,
            bgcolor: "rgba(31,79,63,0.08)",
            "& .MuiLinearProgress-bar": {
              transition: isPaused
                ? "none"
                : `transform ${AUTOPLAY_MS}ms linear`,
              transformOrigin: "left",
            },
          }}
        />
      )}
    </Box>
  );
};

export default ProjectCarousel;