import { Box, Button, Container, Stack, Typography } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { Link as RouterLink } from "react-router-dom";

const NotFound = ({ project = false }) => (
  <Box
    component="main"
    sx={{
      position: "relative",
      isolation: "isolate",
      display: "grid",
      minHeight: "100svh",
      overflow: "hidden",
      bgcolor: "#173a2f",
      color: "#fffaf2",
      background:
        "radial-gradient(circle at 42% 48%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 28%, transparent 52%), radial-gradient(circle at 78% 18%, rgba(216,195,156,0.2), transparent 26%), linear-gradient(145deg, #102e25 0%, #214f40 55%, #173a2f 100%)",
    }}
  >
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: { xs: "12%", md: "16%" },
        right: { xs: "-22%", md: "8%" },
        zIndex: -1,
        width: { xs: 260, md: 430 },
        aspectRatio: "1",
        border: "1px solid rgba(255,250,242,0.22)",
        borderRadius: "38% 62% 58% 42% / 48% 38% 62% 52%",
        bgcolor: "rgba(255,255,255,0.06)",
        transform: "rotate(14deg)",
        "&::before, &::after": {
          content: '""',
          position: "absolute",
          border: "1px solid rgba(255,250,242,0.12)",
          borderRadius: "inherit",
        },
        "&::before": { inset: 34 },
        "&::after": { inset: 76 },
      }}
    />

    <Container
      maxWidth="lg"
      sx={{
        display: "flex",
        alignItems: "center",
        pt: { xs: 14, md: 17 },
        pb: { xs: 8, md: 10 },
      }}
    >
      <Stack alignItems="flex-start" sx={{ maxWidth: 680 }}>
        <Typography
          aria-hidden="true"
          sx={{
            color: "rgba(255,255,255,0.1)",
            fontFamily: '"Manrope", sans-serif',
            fontSize: { xs: "7rem", sm: "10rem", md: "14rem" },
            fontWeight: 800,
            lineHeight: 0.72,
            letterSpacing: "-0.09em",
            userSelect: "none",
          }}
        >
          404
        </Typography>
        <Typography
          variant="overline"
          sx={{
            mt: { xs: 4, md: 5 },
            color: "#d8c39c",
            fontWeight: 800,
            letterSpacing: 1.8,
          }}
        >
          {project ? "Project unavailable" : "Lost the plot?"}
        </Typography>
        <Typography
          component="h1"
          sx={{
            mt: 1,
            maxWidth: "13ch",
            fontFamily: '"Manrope", sans-serif',
            fontSize: { xs: "2.4rem", sm: "3.5rem", md: "4.7rem" },
            fontWeight: 600,
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
          }}
        >
          {project
            ? "This project could not be found."
            : "This road doesn’t lead anywhere."}
        </Typography>
        <Typography
          sx={{
            mt: 2,
            maxWidth: "52ch",
            color: "rgba(255,250,242,0.78)",
            fontSize: { xs: "1rem", md: "1.08rem" },
            lineHeight: 1.7,
          }}
        >
          {project
            ? "The project may have moved, been renamed, or is no longer available."
            : "The page may have moved or the address may be incorrect. Let’s get you back to familiar ground."}
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.2}
          sx={{ mt: 3.5, width: { xs: "100%", sm: "auto" } }}
        >
          <Button
            component={RouterLink}
            to="/"
            variant="contained"
            startIcon={<ArrowBackRoundedIcon />}
            sx={{
              px: 2.5,
              py: 1.15,
              borderRadius: 99,
              bgcolor: "#d8c39c",
              color: "#173a2f",
              fontWeight: 800,
              textTransform: "none",
              boxShadow: "none",
              "&:hover": { bgcolor: "#e7d6b6" },
            }}
          >
            Back home
          </Button>
          <Button
            component={RouterLink}
            to="/#portfolio"
            variant="outlined"
            endIcon={<ArrowOutwardRoundedIcon />}
            sx={{
              px: 2.5,
              py: 1.1,
              borderRadius: 99,
              borderColor: "rgba(255,250,242,0.35)",
              color: "#fffaf2",
              fontWeight: 750,
              textTransform: "none",
              bgcolor: "rgba(255,255,255,0.06)",
              "&:hover": {
                borderColor: "#d8c39c",
                bgcolor: "rgba(255,255,255,0.12)",
              },
            }}
          >
            Browse projects
          </Button>
        </Stack>
      </Stack>
    </Container>
  </Box>
);

export default NotFound;
