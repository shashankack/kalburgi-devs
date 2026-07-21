import { useEffect, useRef } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { optimizeMediaUrl } from "../utils/media";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_IMAGE =
  "https://res.cloudinary.com/f7tjcerd/image/upload/v1784369099/DJI_0106_aqr1od.jpg";

const stats = [
  { value: "25+", label: "Years shaping land across Hubli–Dharwad" },
  { value: "60+", label: "Residential & commercial projects delivered" },
  { value: "3,000+", label: "Families and investors who trusted us" },
];

const priorities = [
  {
    title: "Clear titles, clear layouts",
    copy: "Approvals, plotting, and documentation you can follow    so ownership feels confident from day one.",
  },
  {
    title: "Infrastructure that works",
    copy: "Roads, drainage, and usable site planning come before the first handover, not after.",
  },
  {
    title: "Homes and investments that last",
    copy: "From gated communities to commercial landmarks, every layout is built for long-term value.",
  },
];

const AboutPage = () => {
  const pageRef = useRef(null);
  const introRef = useRef(null);
  const mediaRef = useRef(null);
  const storyRef = useRef(null);
  const statsRef = useRef(null);
  const priorityRefs = useRef([]);

  useEffect(() => {
    if (!pageRef.current) return undefined;

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        introRef.current,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
        },
      );

      gsap.fromTo(
        mediaRef.current,
        { autoAlpha: 0, y: 28, scale: 1.03 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mediaRef.current,
            start: "top 78%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        [storyRef.current, statsRef.current],
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: storyRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        priorityRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: priorityRefs.current[0],
            start: "top 84%",
            once: true,
          },
        },
      );
    });

    return () => matchMedia.revert();
  }, []);

  return (
    <Box
      ref={pageRef}
      component="main"
      sx={{
        position: "relative",
        overflow: "hidden",
        pt: { xs: 10, md: 12 },
        pb: { xs: 6, md: 13 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
        background:
          "radial-gradient(circle at 12% 8%, rgba(31,79,63,0.08) 0%, transparent 36%), radial-gradient(circle at 88% 92%, rgba(211,188,145,0.16) 0%, transparent 40%), linear-gradient(180deg, #f7f3eb 0%, #fbf8f2 100%)",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "12%",
          left: "-10vw",
          width: { xs: 240, md: 520 },
          aspectRatio: "1",
          borderRadius: "48% 52% 58% 42%",
          border: "1px solid rgba(31,79,63,0.1)",
          background:
            "radial-gradient(circle, rgba(31,79,63,0.08), transparent 68%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth={false}
        disableGutters
        sx={{ position: "relative", zIndex: 1 }}
      >
        <Box ref={introRef} sx={{ maxWidth: 920 }}>
          <Breadcrumbs
            aria-label="breadcrumb"
            sx={{
              mb: 2,
              "& .MuiBreadcrumbs-separator": { color: "text.secondary" },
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
                color: "text.secondary",
                fontWeight: 600,
                fontSize: "0.85rem",
              }}
            >
              <HomeOutlinedIcon sx={{ fontSize: 16 }} />
              Home
            </Link>
            <Typography
              sx={{ color: "primary.main", fontWeight: 700, fontSize: "0.85rem" }}
            >
              About
            </Typography>
          </Breadcrumbs>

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
              About Kalburgi Developers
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
            variant="h1"
            sx={{
              mt: { xs: 1.5, md: 2.2 },
              maxWidth: "16ch",
              fontSize: {
                xs: "2.05rem",
                sm: "3.15rem",
                md: "clamp(3.2rem, 5vw, 5.2rem)",
              },
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
            }}
          >
            Founder-led land development,{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              rooted in Hubli–Dharwad
            </Box>
            .
          </Typography>

          <Typography
            sx={{
              mt: 2,
              maxWidth: "54ch",
              color: "text.secondary",
              fontSize: { xs: "1rem", md: "1.08rem" },
              lineHeight: 1.68,
            }}
          >
            For over twenty-five years, Kalburgi Developers has turned land into
            places people live, invest in, and grow with    from plotted
            communities to commercial landmarks.
          </Typography>
        </Box>

        <Box
          ref={mediaRef}
          sx={{
            position: "relative",
            mt: { xs: 4, md: 6 },
            minHeight: { xs: 260, sm: 360, md: 480 },
            borderRadius: {
              xs: "28px 12px 28px 12px",
              md: "42px 18px 42px 18px",
            },
            overflow: "hidden",
            bgcolor: "#173a2f",
            backgroundImage: `linear-gradient(120deg, rgba(7,27,21,0.55) 0%, rgba(7,27,21,0.18) 48%, rgba(7,27,21,0.45) 100%), url(${optimizeMediaUrl(ABOUT_IMAGE, { width: 1600, quality: "auto:good" })})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Stack
            spacing={1}
            sx={{
              position: "absolute",
              left: { xs: 18, md: 36 },
              bottom: { xs: 18, md: 36 },
              maxWidth: { xs: "90%", md: 420 },
              color: "#fffaf2",
            }}
          >
            <Typography
              sx={{
                fontWeight: 800,
                letterSpacing: 1.4,
                textTransform: "uppercase",
                fontSize: "0.7rem",
                color: "#d8c39c",
              }}
            >
              On the ground
            </Typography>
            <Typography
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 700,
                fontSize: { xs: "1.2rem", md: "1.55rem" },
                lineHeight: 1.25,
                letterSpacing: "-0.02em",
              }}
            >
              Layouts planned for access, livability, and lasting ownership   
              not just plot sales.
            </Typography>
          </Stack>
        </Box>

        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          sx={{ mt: { xs: 4, md: 7 } }}
          alignItems="start"
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack ref={storyRef} spacing={2}>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                Our story
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                }}
              >
                Founder Arvind Kalburgi brings deep experience across
                construction, land banking, and land development. That hands-on
                foundation still guides every Kalburgi project    from first
                survey stake to final certification.
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                }}
              >
                Today the focus is premium plotted communities and commercial
                destinations across Hubli–Dharwad: clear legal pathways,
                practical infrastructure, and layouts families and investors can
                trust for the long run.
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                }}
              >
                Every project is planned with practical execution in mind:
                access roads, site usability, layout clarity, and long-term
                livability are all considered before the first plot is handed
                over.
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box ref={statsRef}>
              <Typography
                variant="overline"
                sx={{
                  color: "text.secondary",
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                By the numbers
              </Typography>
              <Stack spacing={0} sx={{ mt: 0.5 }}>
                {stats.map((stat, index) => (
                  <Box
                    key={stat.label}
                    sx={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: 2,
                      py: { xs: 1.6, md: 2 },
                      borderTop: "1px solid rgba(31,79,63,0.18)",
                      borderBottom:
                        index === stats.length - 1
                          ? "1px solid rgba(31,79,63,0.18)"
                          : "none",
                      background:
                        index === 0
                          ? "linear-gradient(90deg, rgba(31,79,63,0.07), transparent)"
                          : "transparent",
                      px: { xs: 0.5, md: 1 },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Manrope", sans-serif',
                        fontWeight: 700,
                        fontSize: { xs: "1.75rem", md: "2.25rem" },
                        color: "primary.main",
                        lineHeight: 1,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontWeight: 600,
                        fontSize: { xs: "0.88rem", md: "0.95rem" },
                        textAlign: "right",
                        maxWidth: "22ch",
                        lineHeight: 1.4,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: { xs: 5, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{
              color: "primary.main",
              fontWeight: 800,
              letterSpacing: 1.4,
            }}
          >
            What we prioritize
          </Typography>
          <Grid container spacing={{ xs: 2.5, md: 4 }} sx={{ mt: 0.5 }}>
            {priorities.map((item, index) => (
              <Grid key={item.title} size={{ xs: 12, md: 4 }}>
                <Stack
                  ref={(el) => {
                    priorityRefs.current[index] = el;
                  }}
                  spacing={1.2}
                  sx={{
                    pt: 2,
                    borderTop: "1px solid rgba(31,79,63,0.2)",
                    height: "100%",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 800,
                      fontSize: "0.78rem",
                      letterSpacing: 1.5,
                      color: "#b89a6a",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 700,
                      fontSize: { xs: "1.15rem", md: "1.25rem" },
                      color: "#143228",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.25,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "text.secondary",
                      lineHeight: 1.7,
                      fontSize: "0.95rem",
                    }}
                  >
                    {item.copy}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ mt: { xs: 5, md: 8 } }}
        >
          <Button
            component={RouterLink}
            to="/#portfolio"
            variant="contained"
            color="primary"
            endIcon={<ArrowOutwardRoundedIcon />}
            sx={{
              px: 2.5,
              py: 1.2,
              fontWeight: 800,
              textTransform: "none",
              borderRadius: 2,
              boxShadow: "none",
              "&:hover": { boxShadow: "none" },
            }}
          >
            Explore projects
          </Button>
          <Button
            component={RouterLink}
            to="/#contact"
            variant="outlined"
            color="primary"
            sx={{
              px: 2.5,
              py: 1.2,
              fontWeight: 700,
              textTransform: "none",
              borderRadius: 2,
            }}
          >
            Get in touch
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default AboutPage;
