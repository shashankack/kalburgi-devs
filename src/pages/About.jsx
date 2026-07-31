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
  { value: "1995", label: "Year Kalburgi Developers was established" },
  { value: "30+", label: "Years of trusted development" },
  { value: "1000s", label: "Customers across Hubballi–Dharwad" },
];

const priorities = [
  {
    title: "Trust & transparency",
    copy: "Every project carries our family name — so accountability, legal clarity, and honest communication come first.",
  },
  {
    title: "Quality that lasts",
    copy: "We build communities meant to improve quality of life and appreciate in value long after handover.",
  },
  {
    title: "Customer-first service",
    copy: "Relationships matter as much as construction. Success is satisfied customers who recommend us to the next generation.",
  },
];

const founderQa = [
  {
    question:
      "Can you introduce yourself and tell us a little about your background?",
    answer:
      "My name is Arvind Kalburgi, Founder of Kalburgi Developers. I come from a family with a strong entrepreneurial background, and I’ve always believed that real estate is about creating long-term value for people and communities. Over the years, we’ve focused on developing quality residential and commercial projects while earning the trust of thousands of customers across Hubballi-Dharwad.",
  },
  {
    question: "What made you step into the real estate industry?",
    answer:
      "I saw real estate as an opportunity to make a lasting impact. A home or a plot is one of the biggest investments a person makes, and I wanted to build projects that people could trust, not just buy.",
  },
  {
    question: "When did you start Kalburgi Developers?",
    answer:
      "Kalburgi Developers was established in 1995 with the vision of delivering quality developments backed by transparency, trust, and long-term customer satisfaction.",
  },
  {
    question: "What inspired you to start Kalburgi Developers?",
    answer:
      "The inspiration came from the growing need for honest and reliable developers. We wanted to create a company that valued relationships just as much as construction and treated every customer’s investment with responsibility.",
  },
  {
    question: "What was the vision behind creating the brand?",
    answer:
      "Our vision has always been to develop communities that improve people’s quality of life while maintaining the highest standards of integrity, quality, and customer service. We don’t just build projects — we build trust.",
  },
  {
    question:
      "Why did you choose the name “Kalburgi Developers”? Is there a story behind it?",
    answer:
      "The name represents our family’s legacy and values. We wanted the company to carry our surname because it reflects accountability. Every project we deliver carries our family’s reputation, so we stand behind every promise we make.",
  },
  {
    question: "What does Kalburgi Developers stand for as a brand?",
    answer:
      "Kalburgi Developers stands for trust, transparency, quality, timely delivery, and customer-first service. Our goal is to create developments that people are proud to own and that continue to appreciate in value over time.",
  },
  {
    question:
      "Who is Kalburgi Developers built for? Who is your ideal customer?",
    answer:
      "We build for families, professionals, first-time homebuyers, investors, and anyone looking for secure and well-planned real estate. Whether someone is buying their dream home or making an investment, we aim to provide the right solution.",
  },
  {
    question:
      "What makes Kalburgi Developers different from other real estate developers?",
    answer:
      "Our biggest strength is trust built over decades. Since 1995, we’ve delivered projects with a focus on quality, legal clarity, transparency, and long-term customer relationships. We believe success comes from satisfied customers who recommend us to the next generation.",
  },
  {
    question: "What is one promise Kalburgi Developers makes to every customer?",
    answer:
      "“We treat every investment as if it were our own.” Our promise is to deliver quality, maintain complete transparency, and build relationships that last long after the project is completed. That’s the foundation on which Kalburgi Developers has grown for over three decades.",
    quote: "We treat every investment as if it were our own.",
  },
];

const AboutPage = () => {
  const pageRef = useRef(null);
  const introRef = useRef(null);
  const mediaRef = useRef(null);
  const storyRef = useRef(null);
  const statsRef = useRef(null);
  const priorityRefs = useRef([]);
  const qaSectionRef = useRef(null);
  const qaItemRefs = useRef([]);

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

      gsap.fromTo(
        qaSectionRef.current,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: qaSectionRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        qaItemRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: qaSectionRef.current,
            start: "top 70%",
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
              rooted in Hubballi–Dharwad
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
            Since 1995, Kalburgi Developers has built quality residential and
            commercial projects on a foundation of transparency, trust, and
            long-term customer satisfaction.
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
              maxWidth: { xs: "90%", md: 440 },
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
              Our promise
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
              “We treat every investment as if it were our own.”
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
                Founder Arvind Kalburgi comes from a family with a strong
                entrepreneurial background. He has always believed that real
                estate is about creating long-term value for people and
                communities — not just transactions.
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                }}
              >
                Established in 1995, Kalburgi Developers was built for families,
                professionals, first-time buyers, and investors seeking secure,
                well-planned real estate across Hubballi–Dharwad.
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.98rem", md: "1.05rem" },
                }}
              >
                We don’t just build projects — we build trust. Every development
                carries our family name, so we stand behind every promise we
                make.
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
            What we stand for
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

        <Box ref={qaSectionRef} sx={{ mt: { xs: 6, md: 10 } }}>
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
              In conversation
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
            sx={{
              mt: 1.5,
              maxWidth: "18ch",
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 700,
              fontSize: {
                xs: "1.85rem",
                sm: "2.4rem",
                md: "clamp(2.5rem, 3.8vw, 3.4rem)",
              },
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#143228",
            }}
          >
            With Arvind Kalburgi, Founder
          </Typography>
          <Typography
            sx={{
              mt: 1.5,
              maxWidth: "52ch",
              color: "text.secondary",
              lineHeight: 1.7,
            }}
          >
            A closer look at the values, vision, and promise behind Kalburgi
            Developers — from a family legacy to communities built for the long
            run.
          </Typography>

          <Stack spacing={{ xs: 3.5, md: 4.5 }} sx={{ mt: { xs: 4, md: 5.5 } }}>
            {founderQa.map((item, index) => (
              <Box
                key={item.question}
                ref={(el) => {
                  qaItemRefs.current[index] = el;
                }}
                sx={{
                  pt: { xs: 2.5, md: 3 },
                  borderTop: "1px solid rgba(31,79,63,0.16)",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.5}
                  alignItems="flex-start"
                  sx={{ mb: 1.4 }}
                >
                  <Typography
                    sx={{
                      flex: "0 0 auto",
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 800,
                      fontSize: "0.78rem",
                      letterSpacing: 1.4,
                      color: "#b89a6a",
                      pt: 0.35,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Typography>
                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: '"Manrope", sans-serif',
                      fontWeight: 700,
                      fontSize: { xs: "1.05rem", md: "1.2rem" },
                      lineHeight: 1.35,
                      letterSpacing: "-0.015em",
                      color: "#143228",
                    }}
                  >
                    {item.question}
                  </Typography>
                </Stack>

                {item.quote ? (
                  <Box
                    sx={{
                      ml: { xs: 0, sm: 4.2 },
                      mb: 1.5,
                      pl: 2,
                      borderLeft: "3px solid #d8c39c",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Manrope", sans-serif',
                        fontWeight: 700,
                        fontSize: { xs: "1.15rem", md: "1.35rem" },
                        lineHeight: 1.35,
                        letterSpacing: "-0.02em",
                        color: "primary.main",
                      }}
                    >
                      “{item.quote}”
                    </Typography>
                  </Box>
                ) : null}

                <Typography
                  sx={{
                    ml: { xs: 0, sm: 4.2 },
                    color: "text.secondary",
                    lineHeight: 1.8,
                    fontSize: { xs: "0.96rem", md: "1.02rem" },
                    maxWidth: "68ch",
                  }}
                >
                  {item.answer}
                </Typography>
              </Box>
            ))}
          </Stack>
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
