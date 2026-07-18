import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Chip,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { projectGridContent } from "../locales/en";
import { optimizeMediaUrl } from "../utils/media";

const FILTERS = [
  { id: "all", label: "All projects" },
  { id: "ongoing", label: "Ongoing" },
  { id: "completed", label: "Completed" },
  { id: "upcoming", label: "Upcoming" },
];

const fallbackGradients = [
  "linear-gradient(145deg, #143b30 0%, #2f705a 55%, #d2b77f 100%)",
  "linear-gradient(160deg, #7f6841 0%, #c5aa74 40%, #244f41 100%)",
  "linear-gradient(135deg, #173a2f 0%, #3d7a64 50%, #9d8050 100%)",
  "linear-gradient(155deg, #244f41 0%, #8a6e3d 45%, #d8c39c 100%)",
];

const tileShapes = [
  "36px 16px 40px 16px",
  "16px 40px 16px 36px",
  "40px 40px 16px 40px",
  "16px 36px 40px 16px",
];

const getProjectPhase = (project) => {
  const status = project.status.toLowerCase();

  if (status === "completed") return "completed";
  if (
    status.includes("upcoming") ||
    status.includes("pre-launch") ||
    status.includes("planning")
  ) {
    return "upcoming";
  }

  return "ongoing";
};

const ProjectCard = memo(function ProjectCard({
  project,
  index,
  viewProjectLabel,
  onOpen,
  animate,
}) {
  const handleOpen = () => onOpen(project.id);

  return (
    <Box
      component="article"
      role="link"
      tabIndex={0}
      aria-label={`${viewProjectLabel}: ${project.title}`}
      onClick={handleOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      }}
      sx={{
        position: "relative",
        isolation: "isolate",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minWidth: 0,
        minHeight: { xs: 300, sm: 340, md: 380 },
        overflow: "hidden",
        borderRadius: tileShapes[index % tileShapes.length],
        color: "#fffaf2",
        bgcolor: "#173a2f",
        cursor: "pointer",
        opacity: animate ? undefined : 0,
        boxShadow: "0 16px 40px rgba(21,45,36,0.16)",
        animation: animate
          ? "projectTileIn 560ms cubic-bezier(0.22, 1, 0.36, 1) both"
          : "none",
        animationDelay: animate ? `${Math.min(index, 8) * 55}ms` : "0ms",
        transition: "transform 320ms ease, box-shadow 320ms ease",
        "@keyframes projectTileIn": {
          from: { opacity: 0, transform: "translateY(28px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "@media (prefers-reduced-motion: reduce)": {
          opacity: 1,
          animation: "none",
          transition: "none",
        },
        "&:hover, &:focus-visible": {
          transform: "translateY(-8px)",
          boxShadow: "0 28px 56px rgba(21,45,36,0.24)",
          "& [data-card-image]": { transform: "scale(1.07)" },
          "& [data-card-arrow]": {
            bgcolor: "#d8c39c",
            color: "#173a2f",
            transform: "rotate(0deg) scale(1.06)",
          },
          "& [data-card-blob]": {
            transform: "rotate(12deg) scale(1.1)",
            opacity: 0.9,
          },
        },
        "&:focus-visible": {
          outline: "3px solid #d8c39c",
          outlineOffset: 3,
        },
      }}
    >
      {project.thumbnail ? (
        <Box
          component="img"
          data-card-image
          src={optimizeMediaUrl(project.thumbnail, { width: 720 })}
          alt=""
          loading="lazy"
          decoding="async"
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)",
            "@media (prefers-reduced-motion: reduce)": { transition: "none" },
          }}
        />
      ) : (
        <Box
          data-card-image
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            background: fallbackGradients[index % fallbackGradients.length],
            transition: "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)",
            "@media (prefers-reduced-motion: reduce)": { transition: "none" },
          }}
        />
      )}

      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(180deg, rgba(7,27,21,0.12) 0%, rgba(7,27,21,0.18) 42%, rgba(7,27,21,0.82) 100%)",
          pointerEvents: "none",
        }}
      />

      <Box
        data-card-blob
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 22,
          right: -36,
          zIndex: 1,
          width: 130,
          aspectRatio: "1",
          border: "1px solid rgba(255,255,255,0.22)",
          borderRadius: "42% 58% 64% 36%",
          transform: "rotate(18deg)",
          opacity: 0.7,
          pointerEvents: "none",
          transition: "transform 400ms ease, opacity 400ms ease",
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        }}
      />

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
        sx={{ position: "relative", zIndex: 2, p: 2 }}
      >
        <Chip
          label={project.status}
          size="small"
          sx={{
            bgcolor: "rgba(255,250,242,0.94)",
            color: "primary.main",
            fontSize: "0.72rem",
            fontWeight: 800,
            backdropFilter: "blur(8px)",
          }}
        />
        <Box
          data-card-arrow
          sx={{
            display: "grid",
            placeItems: "center",
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.35)",
            bgcolor: "rgba(16,43,35,0.35)",
            color: "#fffaf2",
            backdropFilter: "blur(8px)",
            transform: "rotate(-14deg)",
            transition:
              "transform 280ms ease, background-color 280ms ease, color 280ms ease",
            "@media (prefers-reduced-motion: reduce)": { transition: "none" },
          }}
        >
          <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} />
        </Box>
      </Stack>

      <Stack
        spacing={0.85}
        sx={{ position: "relative", zIndex: 2, p: 2, pt: 0 }}
      >
        <Typography
          component="h3"
          sx={{
            maxWidth: "12ch",
            fontFamily: '"Manrope", sans-serif',
            fontSize: { xs: "1.55rem", md: "1.7rem" },
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          {project.title}
        </Typography>

        <Stack direction="row" spacing={0.45} alignItems="center">
          <LocationOnOutlinedIcon sx={{ fontSize: 15, opacity: 0.8 }} />
          <Typography
            noWrap
            sx={{ fontSize: "0.8rem", fontWeight: 700, opacity: 0.85 }}
          >
            {project.region}
          </Typography>
        </Stack>

        <Typography
          sx={{
            color: "#d8c39c",
            fontSize: "0.76rem",
            fontWeight: 800,
            letterSpacing: 0.2,
          }}
        >
          {[project.area, project.units]
            .filter((value) => value && value !== "Details on request")
            .slice(0, 1)
            .join("") || project.quickFacts[0]}
        </Typography>
      </Stack>
    </Box>
  );
});

const ProjectGrid = ({
  items = projectGridContent.projects,
  labels = projectGridContent.labels,
}) => {
  const navigate = useNavigate();
  const gridRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [revealed, setRevealed] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  useEffect(() => {
    if (revealed) return undefined;

    const node = gridRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  const projectsWithPhase = useMemo(
    () =>
      items.map((project) => ({
        project,
        phase: getProjectPhase(project),
      })),
    [items],
  );

  const counts = useMemo(
    () =>
      projectsWithPhase.reduce(
        (result, { phase }) => {
          result.all += 1;
          result[phase] += 1;
          return result;
        },
        { all: 0, ongoing: 0, completed: 0, upcoming: 0 },
      ),
    [projectsWithPhase],
  );

  const visibleProjects = useMemo(
    () =>
      activeFilter === "all"
        ? projectsWithPhase
        : projectsWithPhase.filter(({ phase }) => phase === activeFilter),
    [activeFilter, projectsWithPhase],
  );

  const openProject = useCallback(
    (projectId) => navigate(`/projects/${projectId}`),
    [navigate],
  );

  if (!items.length) return null;

  return (
    <Box ref={gridRef} aria-label={labels.grid}>
      <Tabs
        value={activeFilter}
        onChange={(_, value) => setActiveFilter(value)}
        variant="scrollable"
        scrollButtons={false}
        aria-label="Filter projects by status"
        sx={{
          mb: { xs: 2.5, md: 3 },
          minHeight: 44,
          "& .MuiTabs-flexContainer": { gap: 0.8 },
          "& .MuiTabs-indicator": { display: "none" },
          "& .MuiTab-root": {
            minHeight: 42,
            minWidth: 0,
            px: { xs: 1.7, sm: 2.2 },
            py: 0.8,
            border: "1px solid rgba(31,79,63,0.16)",
            borderRadius: 99,
            color: "text.secondary",
            fontSize: { xs: "0.78rem", sm: "0.84rem" },
            fontWeight: 750,
            textTransform: "none",
            transition: "background-color 200ms ease, color 200ms ease",
          },
          "& .Mui-selected": {
            borderColor: "primary.main",
            bgcolor: "primary.main",
            color: "#fffaf2 !important",
          },
        }}
      >
        {FILTERS.map((filter) => (
          <Tab
            key={filter.id}
            value={filter.id}
            label={`${filter.label} · ${counts[filter.id]}`}
          />
        ))}
      </Tabs>

      <Box
        key={activeFilter}
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {visibleProjects.map(({ project }, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            viewProjectLabel={labels.viewProject}
            onOpen={openProject}
            animate={revealed}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ProjectGrid;
