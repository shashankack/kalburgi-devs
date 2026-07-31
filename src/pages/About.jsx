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

import MarqueeBanner from "../components/MarqueeBanner";
import { optimizeMediaUrl } from "../utils/media";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_IMAGE =
  "https://res.cloudinary.com/f7tjcerd/image/upload/v1784369099/DJI_0106_aqr1od.jpg";

const stats = [
  { value: "1995", label: "Founded with purpose" },
  { value: "30+", label: "Years of trusted development" },
  { value: "1000s", label: "Families across Hubballi–Dharwad" },
];

const pillars = [
  {
    title: "Trust",
    copy: "Every project carries our family name  so accountability is never optional.",
  },
  {
    title: "Transparency",
    copy: "Clear communication and legal clarity, so every investment feels secure.",
  },
  {
    title: "Quality",
    copy: "Communities planned to improve quality of life and hold value over time.",
  },
  {
    title: "Customer-first",
    copy: "Relationships that last long after handover  and recommendations that span generations.",
  },
];

const audiences = [
  "Families looking for a lasting home",
  "First-time homebuyers seeking clarity and guidance",
  "Professionals investing in well-planned communities",
  "Investors focused on secure, appreciating real estate",
];

const AboutPage = () => {
  const pageRef = useRef(null);
  const heroCopyRef = useRef(null);
  const heroMediaRef = useRef(null);
  const heroImageRef = useRef(null);
  const storyRef = useRef(null);
  const yearRef = useRef(null);
  const statsRef = useRef(null);
  const statItemRefs = useRef([]);
  const visionRef = useRef(null);
  const pillarRefs = useRef([]);
  const audienceRef = useRef(null);
  const promiseRef = useRef(null);

  useEffect(() => {
    if (!pageRef.current) return undefined;

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .fromTo(
          heroCopyRef.current?.children || [],
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 },
        )
        .fromTo(
          heroMediaRef.current,
          { autoAlpha: 0, x: 40, clipPath: "inset(8% 0% 8% 12%)" },
          {
            autoAlpha: 1,
            x: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
          },
          0.15,
        );

      if (heroImageRef.current) {
        gsap.to(heroImageRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: heroMediaRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.fromTo(
        yearRef.current,
        { autoAlpha: 0, x: -40 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: storyRef.current,
            start: "top 78%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        storyRef.current,
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: storyRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        statItemRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        visionRef.current,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: visionRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        pillarRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: pillarRefs.current[0],
            start: "top 84%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        [audienceRef.current, promiseRef.current],
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: audienceRef.current,
            start: "top 82%",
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
        pt: { xs: 10, md: 11 },
        pb: 0,
        background:
          "radial-gradient(circle at 8% 6%, rgba(31,79,63,0.09) 0%, transparent 34%), radial-gradient(circle at 92% 18%, rgba(211,188,145,0.18) 0%, transparent 38%), linear-gradient(180deg, #f7f3eb 0%, #fbf8f2 42%, #f4efe6 100%)",
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: "8%",
          right: "-18vw",
          width: { xs: 280, md: 640 },
          aspectRatio: "1",
          borderRadius: "46% 54% 42% 58%",
          border: "1px solid rgba(31,79,63,0.1)",
          background:
            "radial-gradient(circle, rgba(31,79,63,0.07), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
        }}
      >
        {/* Hero: split composition */}
        <Grid
          container
          spacing={{ xs: 3.5, md: 5 }}
          alignItems="center"
          sx={{ minHeight: { md: "78vh" }, pb: { xs: 2, md: 4 } }}
        >
          <Grid size={{ xs: 12, md: 5.5 }}>
            <Stack ref={heroCopyRef} spacing={{ xs: 2, md: 2.4 }}>
              <Breadcrumbs
                aria-label="breadcrumb"
                sx={{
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
                  sx={{
                    color: "primary.main",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                  }}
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
                    width: { xs: 42, md: 72 },
                    height: 1,
                    bgcolor: "rgba(31,79,63,0.38)",
                  }}
                />
              </Stack>

              <Typography
                variant="h1"
                sx={{
                  maxWidth: "11ch",
                  fontSize: {
                    xs: "2.35rem",
                    sm: "3.4rem",
                    md: "clamp(3.4rem, 5.4vw, 5.6rem)",
                  },
                  lineHeight: 0.96,
                  letterSpacing: "-0.04em",
                }}
              >
                We don’t just build projects.{" "}
                <Box component="span" sx={{ color: "primary.main" }}>
                  We build trust.
                </Box>
              </Typography>

              <Typography
                sx={{
                  maxWidth: "38ch",
                  color: "text.secondary",
                  fontSize: { xs: "1rem", md: "1.08rem" },
                  lineHeight: 1.7,
                }}
              >
                Founded by Arvind Kalburgi in 1995, we create quality residential
                and commercial communities across Hubballi–Dharwad  with
                transparency, integrity, and long-term value at the centre.
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.4} pt={0.5}>
                <Button
                  component={RouterLink}
                  to="/#portfolio"
                  variant="contained"
                  color="primary"
                  endIcon={<ArrowOutwardRoundedIcon />}
                  sx={{
                    px: 2.4,
                    py: 1.15,
                    fontWeight: 800,
                    textTransform: "none",
                    borderRadius: 2,
                    boxShadow: "none",
                    alignSelf: { xs: "stretch", sm: "flex-start" },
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
                    px: 2.4,
                    py: 1.15,
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: 2,
                    alignSelf: { xs: "stretch", sm: "flex-start" },
                  }}
                >
                  Get in touch
                </Button>
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6.5 }}>
            <Box
              ref={heroMediaRef}
              sx={{
                position: "relative",
                height: { xs: 320, sm: 420, md: "min(72vh, 640px)" },
                borderRadius: {
                  xs: "28px 10px 36px 10px",
                  md: "48px 14px 64px 14px",
                },
                overflow: "hidden",
                bgcolor: "#173a2f",
              }}
            >
              <Box
                ref={heroImageRef}
                sx={{
                  position: "absolute",
                  inset: "-12% 0 -12%",
                  backgroundImage: `url(${optimizeMediaUrl(ABOUT_IMAGE, { width: 1600, quality: "auto:good" })})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  willChange: "transform",
                }}
              />
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(160deg, rgba(7,27,21,0.15) 20%, rgba(7,27,21,0.55) 100%)",
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 16, md: 28 },
                  right: { xs: 16, md: 28 },
                  bottom: { xs: 16, md: 28 },
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { sm: "flex-end" },
                  justifyContent: "space-between",
                  gap: 2,
                  color: "#fffaf2",
                }}
              >
                <Stack spacing={0.6} sx={{ maxWidth: 360 }}>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      textTransform: "uppercase",
                      fontSize: "0.68rem",
                      color: "#d8c39c",
                    }}
                  >
                    Since 1995
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 700,
                      fontSize: { xs: "1.05rem", md: "1.28rem" },
                      lineHeight: 1.28,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Communities that improve quality of life  and carry our
                    family reputation in every promise.
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    fontFamily: '"Manrope", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: "3rem", md: "4.2rem" },
                    lineHeight: 0.85,
                    letterSpacing: "-0.05em",
                    color: "rgba(216,195,156,0.88)",
                    alignSelf: { xs: "flex-end", sm: "auto" },
                  }}
                >
                  30+
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Values marquee */}
      <Box sx={{ mt: { xs: 3, md: 2 }, mx: { xs: -0.5, md: 0 } }}>
        <MarqueeBanner
          words={[
            "Trust",
            "Transparency",
            "Quality",
            "Customer-first",
            "Since 1995",
            "Hubballi–Dharwad",
          ]}
          bgColor="#173a2f"
          color="#d8c39c"
          speed={32}
          separator="·"
        />
      </Box>

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
          pt: { xs: 6, md: 10 },
          pb: { xs: 6, md: 12 },
        }}
      >
        {/* Story with oversized year */}
        <Grid
          container
          spacing={{ xs: 2, md: 6 }}
          alignItems="center"
          sx={{ position: "relative" }}
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              ref={yearRef}
              aria-hidden="true"
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 800,
                fontSize: {
                  xs: "5.5rem",
                  sm: "7rem",
                  md: "clamp(7rem, 12vw, 11rem)",
                },
                lineHeight: 0.85,
                letterSpacing: "-0.06em",
                color: "rgba(31,79,63,0.3)",
                userSelect: "none",
                textAlign: { xs: "left", md: "right" },
                pr: { md: 1 },
              }}
            >
              1995
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Stack ref={storyRef} spacing={2.2} sx={{ maxWidth: 640 }}>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                Our beginning
              </Typography>
              <Typography
                sx={{
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: "1.45rem", md: "1.85rem" },
                  lineHeight: 1.2,
                  letterSpacing: "-0.03em",
                  color: "#143228",
                  maxWidth: "22ch",
                }}
              >
                Real estate as lasting impact  not just business.
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                }}
              >
                Arvind Kalburgi comes from a family with a strong entrepreneurial
                background. He saw real estate as a chance to make a lasting
                impact. A home or a plot is one of the biggest investments a
                person makes  and he wanted to build projects people could
                trust, not just buy.
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                }}
              >
                That belief led to Kalburgi Developers: honest, reliable
                development where relationships matter as much as construction.
                By putting the Kalburgi family name on every project, we stand
                behind every promise we make.
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        {/* Stats strip */}
        <Box
          ref={statsRef}
          sx={{
            mt: { xs: 6, md: 10 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
            gap: { xs: 0, sm: 0 },
            borderTop: "1px solid rgba(31,79,63,0.18)",
            borderBottom: "1px solid rgba(31,79,63,0.18)",
          }}
        >
          {stats.map((stat, index) => (
            <Box
              key={stat.label}
              ref={(el) => {
                statItemRefs.current[index] = el;
              }}
              sx={{
                py: { xs: 3, md: 4.5 },
                px: { xs: 0.5, sm: 2.5, md: 3.5 },
                borderBottom: {
                  xs: index < stats.length - 1 ? "1px solid rgba(31,79,63,0.14)" : "none",
                  sm: "none",
                },
                borderRight: {
                  xs: "none",
                  sm: index < stats.length - 1 ? "1px solid rgba(31,79,63,0.14)" : "none",
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 800,
                  fontSize: { xs: "2.6rem", md: "3.6rem" },
                  color: "primary.main",
                  lineHeight: 0.95,
                  letterSpacing: "-0.045em",
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                sx={{
                  mt: 1.2,
                  color: "text.secondary",
                  fontWeight: 600,
                  fontSize: { xs: "0.9rem", md: "0.98rem" },
                  lineHeight: 1.4,
                  maxWidth: "18ch",
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Vision  full-bleed */}
      <Box
        ref={visionRef}
        sx={{
          position: "relative",
          overflow: "hidden",
          bgcolor: "#173a2f",
          color: "#fffaf2",
          px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
          py: { xs: 7, md: 11 },
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: "-40%",
            left: "55%",
            width: { xs: 280, md: 560 },
            aspectRatio: "1",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(216,195,156,0.18), transparent 68%)",
            pointerEvents: "none",
          }}
        />
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            bottom: "-30%",
            left: "-8%",
            width: { xs: 220, md: 420 },
            aspectRatio: "1",
            borderRadius: "48% 52% 60% 40%",
            border: "1px solid rgba(216,195,156,0.16)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth={false} disableGutters sx={{ position: "relative" }}>
          <Grid container spacing={{ xs: 3, md: 8 }} alignItems="end">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="overline"
                sx={{
                  color: "#d8c39c",
                  fontWeight: 800,
                  letterSpacing: 1.6,
                }}
              >
                Our vision
              </Typography>
              <Typography
                sx={{
                  mt: 2,
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: {
                    xs: "2rem",
                    sm: "2.6rem",
                    md: "clamp(2.6rem, 4.2vw, 3.8rem)",
                  },
                  lineHeight: 1.05,
                  letterSpacing: "-0.035em",
                  maxWidth: "14ch",
                }}
              >
                Communities people are proud to own.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                sx={{
                  color: "rgba(255,250,242,0.72)",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                  maxWidth: "38ch",
                  pb: { md: 0.5 },
                }}
              >
                We develop places that improve quality of life while holding the
                highest standards of integrity, quality, and customer service —
                developments that continue to appreciate over time.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container
        maxWidth={false}
        disableGutters
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
          pt: { xs: 6, md: 10 },
          pb: { xs: 7, md: 13 },
        }}
      >
        {/* Pillars */}
        <Box>
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ md: "flex-end" }}
            spacing={1.5}
            sx={{ mb: { xs: 3, md: 4 } }}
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
                What we stand for
              </Typography>
              <Typography
                sx={{
                  mt: 1,
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: "1.55rem", md: "2.1rem" },
                  letterSpacing: "-0.03em",
                  color: "#143228",
                  maxWidth: "16ch",
                  lineHeight: 1.15,
                }}
              >
                Four principles. One reputation.
              </Typography>
            </Box>
            <Typography
              sx={{
                color: "text.secondary",
                maxWidth: "34ch",
                lineHeight: 1.65,
                fontSize: "0.95rem",
              }}
            >
              The values that have guided every community we have built since
              1995.
            </Typography>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "repeat(4, 1fr)",
              },
              gap: { xs: 0, md: 0 },
              borderTop: "1px solid rgba(31,79,63,0.2)",
            }}
          >
            {pillars.map((item, index) => (
              <Stack
                key={item.title}
                ref={(el) => {
                  pillarRefs.current[index] = el;
                }}
                spacing={1.4}
                sx={{
                  pt: { xs: 2.5, md: 3.5 },
                  pb: { xs: 2.5, md: 1 },
                  pr: { md: 3 },
                  borderBottom: {
                    xs: "1px solid rgba(31,79,63,0.14)",
                    md: "none",
                  },
                  borderRight: {
                    xs: "none",
                    md:
                      index < pillars.length - 1
                        ? "1px solid rgba(31,79,63,0.14)"
                        : "none",
                  },
                  pl: { md: index === 0 ? 0 : 3 },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Manrope", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: "2.4rem", md: "2.8rem" },
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    color: "rgba(184,154,106,0.55)",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Manrope", sans-serif',
                    fontWeight: 700,
                    fontSize: { xs: "1.2rem", md: "1.35rem" },
                    color: "#143228",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    color: "text.secondary",
                    lineHeight: 1.7,
                    fontSize: "0.92rem",
                    maxWidth: "28ch",
                  }}
                >
                  {item.copy}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Box>

        {/* Audience + promise */}
        <Grid
          container
          spacing={{ xs: 5, md: 8 }}
          sx={{ mt: { xs: 6, md: 10 } }}
          alignItems="start"
        >
          <Grid size={{ xs: 12, md: 5 }}>
            <Box ref={audienceRef}>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                Who we build for
              </Typography>
              <Typography
                sx={{
                  mt: 1.2,
                  mb: 3,
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: "1.4rem", md: "1.7rem" },
                  letterSpacing: "-0.025em",
                  color: "#143228",
                  maxWidth: "16ch",
                  lineHeight: 1.15,
                }}
              >
                Built for people making one of life’s biggest decisions.
              </Typography>
              <Stack spacing={0}>
                {audiences.map((item, index) => (
                  <Box
                    key={item}
                    sx={{
                      display: "flex",
                      gap: 2,
                      alignItems: "baseline",
                      py: 1.6,
                      borderTop: "1px solid rgba(31,79,63,0.14)",
                      borderBottom:
                        index === audiences.length - 1
                          ? "1px solid rgba(31,79,63,0.14)"
                          : "none",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Manrope", sans-serif',
                        fontWeight: 800,
                        fontSize: "0.75rem",
                        letterSpacing: 1.2,
                        color: "#b89a6a",
                        minWidth: 28,
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        lineHeight: 1.5,
                        fontSize: "0.98rem",
                      }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              ref={promiseRef}
              sx={{
                position: "relative",
                overflow: "hidden",
                minHeight: { md: "100%" },
                p: { xs: 3, md: 5 },
                borderRadius: {
                  xs: "28px 12px 40px 12px",
                  md: "40px 16px 56px 16px",
                },
                bgcolor: "#102e25",
                color: "#fffaf2",
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  top: "-45%",
                  right: "-15%",
                  width: 320,
                  aspectRatio: "1",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(216,195,156,0.2), transparent 68%)",
                  pointerEvents: "none",
                }}
              />

              <Typography
                variant="overline"
                sx={{
                  position: "relative",
                  color: "#d8c39c",
                  fontWeight: 800,
                  letterSpacing: 1.4,
                }}
              >
                Our promise
              </Typography>
              <Typography
                sx={{
                  position: "relative",
                  mt: 2,
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: {
                    xs: "1.7rem",
                    md: "clamp(1.9rem, 2.8vw, 2.6rem)",
                  },
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                  maxWidth: "14ch",
                }}
              >
                “We treat every investment as if it were our own.”
              </Typography>
              <Typography
                sx={{
                  position: "relative",
                  mt: 2.5,
                  color: "rgba(255,250,242,0.72)",
                  lineHeight: 1.75,
                  fontSize: "1rem",
                  maxWidth: "44ch",
                }}
              >
                That means quality delivery, complete transparency, and
                relationships that last long after the project is completed —
                the foundation on which Kalburgi Developers has grown for over
                three decades. Real success comes from customers who recommend
                us to the next generation.
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.4}
                sx={{ position: "relative", mt: 4 }}
              >
                <Button
                  component={RouterLink}
                  to="/#portfolio"
                  variant="contained"
                  endIcon={<ArrowOutwardRoundedIcon />}
                  sx={{
                    px: 2.5,
                    py: 1.2,
                    fontWeight: 800,
                    textTransform: "none",
                    borderRadius: 2,
                    bgcolor: "#d8c39c",
                    color: "#102e25",
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#e4d2b0",
                      boxShadow: "none",
                    },
                  }}
                >
                  Explore projects
                </Button>
                <Button
                  component={RouterLink}
                  to="/#contact"
                  variant="outlined"
                  sx={{
                    px: 2.5,
                    py: 1.2,
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: 2,
                    borderColor: "rgba(255,250,242,0.35)",
                    color: "#fffaf2",
                    "&:hover": {
                      borderColor: "#d8c39c",
                      bgcolor: "rgba(216,195,156,0.08)",
                    },
                  }}
                >
                  Get in touch
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutPage;
