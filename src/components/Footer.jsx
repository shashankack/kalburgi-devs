import { useEffect, useRef } from "react";
import { Box, Button, Grid, Stack, TextField, Typography } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const leftRef = useRef(null);
  const middleRef = useRef(null);
  const rightRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      const animatedBlocks = [leftRef.current, middleRef.current, rightRef.current].filter(Boolean);

      gsap.fromTo(
        animatedBlocks,
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 82%",
            end: "top 45%",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        bottomRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 65%",
            end: "top 35%",
            scrub: 1,
          },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Box
      component="footer"
      ref={footerRef}
      sx={{
        mt: 10,
        px: { xs: 2, md: 6 },
        py: { xs: 5, md: 7 },
        backgroundColor: "#173a2f",
        color: "#f4ecde",
      }}
    >
      <Grid container spacing={4} maxWidth={1200} sx={{ mx: "auto" }}>
        <Grid size={{ xs: 12, md: 4 }} ref={leftRef}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            KALBURGI DEVELOPERS
          </Typography>
          <Typography sx={{ color: "rgba(244,236,222,0.82)", mb: 1, fontWeight: 700 }}>
            AVK Brand Subsidiary
          </Typography>
          <Typography sx={{ color: "rgba(244,236,222,0.82)", lineHeight: 1.8 }}>
            We currently focus on residential plotted developments in and around Hubli, delivering trusted layouts with long-term appreciation potential.
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }} ref={middleRef}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>
            Quick Links
          </Typography>
          <Stack spacing={1}>
            {["About", "Portfolio", "Projects", "Documents", "Contact"].map((item) => (
              <Typography key={item} sx={{ color: "rgba(244,236,222,0.82)" }}>
                {item}
              </Typography>
            ))}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }} ref={rightRef}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>
            Request A Callback
          </Typography>
          <Stack spacing={1.2}>
            <TextField
              size="small"
              placeholder="Your Name"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "rgba(255,255,255,0.94)",
                  borderRadius: 2,
                },
              }}
            />
            <TextField
              size="small"
              placeholder="Phone Number"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "rgba(255,255,255,0.94)",
                  borderRadius: 2,
                },
              }}
            />
            <Button
              variant="contained"
              sx={{
                alignSelf: "flex-start",
                textTransform: "none",
                borderRadius: 99,
                bgcolor: "#d8c39c",
                color: "#173a2f",
                fontWeight: 800,
              }}
            >
              Submit
            </Button>
          </Stack>
        </Grid>
      </Grid>

      <Typography
        variant="body2"
        ref={bottomRef}
        sx={{
          mt: 5,
          pt: 2,
          borderTop: "1px solid rgba(244,236,222,0.18)",
          textAlign: "center",
          color: "rgba(244,236,222,0.7)",
        }}
      >
        Copyright {new Date().getFullYear()} KALBURGI DEVELOPERS (AVK Brand).
        All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
