import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectGridContent } from "../locales/en";
import { submitContactLead } from "../utils/contactForm";

gsap.registerPlugin(ScrollTrigger);

const contactDetails = [
  {
    icon: <PhoneOutlinedIcon />,
    label: "Call us",
    value: "Request a callback",
  },
  {
    icon: <EmailOutlinedIcon />,
    label: "Email",
    value: "Use the enquiry form",
  },
  {
    icon: <LocationOnOutlinedIcon />,
    label: "Visit",
    value: "Hubli–Dharwad, Karnataka",
  },
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  project: "",
  message: "",
};

const Contact = () => {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const formRef = useRef(null);
  const detailRefs = useRef([]);

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        introRef.current,
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 74%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        detailRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: introRef.current,
            start: "top 72%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        formRef.current,
        { autoAlpha: 0, y: 38, scale: 0.985 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );
    });

    return () => matchMedia.revert();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    const selectedProject = projectGridContent.projects.find(
      (project) => project.id === form.project,
    );

    try {
      await submitContactLead({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        project: selectedProject?.title || form.project || "Not sure yet",
        message: form.message.trim(),
      });

      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error?.message || "Something went wrong. Please try again.",
      );
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <Box
      component="section"
      id="contact"
      ref={sectionRef}
      data-scroll-section
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 6, md: 12 },
        px: { xs: 1.5, sm: 3, md: 5, lg: 8 },
        scrollMarginTop: { xs: 72, md: 90 },
        background:
          "radial-gradient(circle at 8% 12%, rgba(31,79,63,0.08), transparent 34%), linear-gradient(180deg, #f7f2e9 0%, #eee4d5 100%)",
      }}
    >
      <Container maxWidth={false} disableGutters>
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: { xs: 3, md: 6 },
            bgcolor: "#173a2f",
            color: "#fffaf2",
            boxShadow: "0 30px 80px rgba(20,50,40,0.18)",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: "-30%",
              left: "-12%",
              width: { xs: 320, md: 620 },
              aspectRatio: "1",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(216,195,156,0.18), transparent 68%)",
              pointerEvents: "none",
            }}
          />

          <Grid container>
            <Grid size={{ xs: 12, md: 5.2 }}>
              <Stack
                ref={introRef}
                sx={{
                  position: "relative",
                  height: "100%",
                  p: { xs: 2.5, sm: 4, md: 6 },
                }}
              >
                <Typography
                  variant="overline"
                  sx={{ color: "#d8c39c", fontWeight: 800, letterSpacing: 1.6 }}
                >
                  Contact / 03
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    mt: 1.3,
                    maxWidth: "12ch",
                    color: "#fffaf2",
                    fontSize: {
                      xs: "2rem",
                      sm: "2.8rem",
                      md: "clamp(3rem, 4.5vw, 4.8rem)",
                    },
                    lineHeight: 1,
                    letterSpacing: "-0.035em",
                  }}
                >
                  Let’s find the right plot for you.
                </Typography>
                <Typography
                  sx={{
                    mt: 2,
                    maxWidth: "48ch",
                    color: "rgba(255,250,242,0.7)",
                    lineHeight: 1.75,
                  }}
                >
                  Tell us what you are looking for. Our team will help you
                  compare layouts, understand the documents, and arrange a site
                  visit.
                </Typography>

                <Stack spacing={1.2} sx={{ mt: { xs: 3, md: "auto" }, pt: 3 }}>
                  {contactDetails.map((detail, index) => (
                    <Box
                      ref={(element) => {
                        detailRefs.current[index] = element;
                      }}
                      component={detail.href ? "a" : "div"}
                      href={detail.href}
                      key={detail.label}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "40px minmax(0, 1fr)",
                        alignItems: "center",
                        gap: 1.4,
                        p: 1.4,
                        color: "inherit",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 2.5,
                        textDecoration: "none",
                        transition:
                          "background-color 250ms ease, border-color 250ms ease",
                        "&:hover": detail.href
                          ? {
                              bgcolor: "rgba(255,255,255,0.06)",
                              borderColor: "rgba(216,195,156,0.42)",
                            }
                          : undefined,
                      }}
                    >
                      <Box
                        sx={{
                          display: "grid",
                          placeItems: "center",
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          bgcolor: "rgba(216,195,156,0.14)",
                          color: "#d8c39c",
                          "& svg": { fontSize: 19 },
                        }}
                      >
                        {detail.icon}
                      </Box>
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{
                            color: "rgba(255,250,242,0.5)",
                            fontWeight: 800,
                            textTransform: "uppercase",
                            letterSpacing: 1,
                          }}
                        >
                          {detail.label}
                        </Typography>
                        <Typography
                          sx={{
                            mt: 0.1,
                            overflowWrap: "anywhere",
                            fontSize: { xs: "0.88rem", sm: "0.95rem" },
                            fontWeight: 700,
                          }}
                        >
                          {detail.value}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 6.8 }}>
              <Box
                ref={formRef}
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  position: "relative",
                  m: { xs: 1.5, sm: 2.5, md: 3 },
                  p: { xs: 2, sm: 3.5, md: 4 },
                  borderRadius: { xs: 2.5, md: 4 },
                  bgcolor: "#fffaf2",
                  color: "text.primary",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    color: "primary.main",
                    fontSize: { xs: "1.45rem", md: "1.8rem" },
                  }}
                >
                  Request a callback
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.7,
                    mb: 3,
                    color: "text.secondary",
                    lineHeight: 1.65,
                  }}
                >
                  Share a few details and we’ll get back to you shortly.
                </Typography>

                {status === "success" && (
                  <Alert severity="success" sx={{ mb: 2 }}>
                    Thank you  your enquiry has been received. We’ll call you
                    back shortly.
                  </Alert>
                )}

                {status === "error" && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {errorMessage}
                  </Alert>
                )}

                <Grid container spacing={1.6}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      required
                      fullWidth
                      name="name"
                      label="Your name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      required
                      fullWidth
                      name="phone"
                      label="Phone number"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      name="email"
                      label="Email address"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      select
                      fullWidth
                      name="project"
                      label="Project of interest"
                      value={form.project}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <MenuItem value="">Not sure yet</MenuItem>
                      {projectGridContent.projects.map((project) => (
                        <MenuItem key={project.id} value={project.id}>
                          {project.title}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      name="message"
                      label="How can we help?"
                      value={form.message}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isSubmitting}
                  endIcon={
                    isSubmitting ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <ArrowOutwardRoundedIcon />
                    )
                  }
                  sx={{
                    mt: 2,
                    py: 1.25,
                    borderRadius: 1.5,
                    bgcolor: "primary.main",
                    fontWeight: 800,
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#173a2f", boxShadow: "none" },
                  }}
                >
                  {isSubmitting ? "Sending…" : "Request a callback"}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
