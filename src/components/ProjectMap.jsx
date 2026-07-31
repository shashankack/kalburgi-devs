import { useMemo } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

import { toGoogleMapsEmbedUrl } from "../utils/maps";

const ProjectMap = ({
  mapUrl,
  mapEmbedUrl,
  title,
  location,
  eyebrow = "Location",
  openLabel = "Open in Google Maps",
}) => {
  const openUrl = (mapUrl || "").trim();
  const embedUrl = useMemo(
    () => toGoogleMapsEmbedUrl(mapEmbedUrl),
    [mapEmbedUrl],
  );

  if (!openUrl && !embedUrl) return null;

  return (
    <Box
      data-reveal
      id="location"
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
            {eyebrow}
          </Typography>
          <Typography
            sx={{
              mt: 0.6,
              maxWidth: "40ch",
              color: "text.secondary",
              fontSize: { xs: "1rem", md: "1.08rem" },
              lineHeight: 1.55,
            }}
          >
            {location
              ? `Find ${title} on the map — ${location}.`
              : `Find ${title} on the map.`}
          </Typography>
        </Box>

        {openUrl ? (
          <Button
            component="a"
            href={openUrl}
            target="_blank"
            rel="noopener noreferrer"
            endIcon={<ArrowOutwardRoundedIcon />}
            startIcon={<LocationOnOutlinedIcon />}
            sx={{
              px: 2,
              py: 1,
              fontWeight: 800,
              textTransform: "none",
              borderRadius: 2,
              color: "primary.main",
              bgcolor: "rgba(31,79,63,0.08)",
              "&:hover": { bgcolor: "rgba(31,79,63,0.14)" },
            }}
          >
            {openLabel}
          </Button>
        ) : null}
      </Stack>

      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: {
            xs: "24px 12px 36px 12px",
            md: "32px 16px 48px 16px",
          },
          border: "1px solid rgba(31,79,63,0.14)",
          bgcolor: "#173a2f",
          boxShadow: "0 18px 44px rgba(31,79,63,0.1)",
          minHeight: { xs: 260, md: 380 },
        }}
      >
        {embedUrl ? (
          <Box
            component="iframe"
            title={`${title} location map`}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            sx={{
              display: "block",
              width: "100%",
              height: { xs: 260, md: 380 },
              border: 0,
            }}
          />
        ) : openUrl ? (
          <Stack
            component="a"
            href={openUrl}
            target="_blank"
            rel="noopener noreferrer"
            alignItems="center"
            justifyContent="center"
            spacing={1.5}
            sx={{
              height: { xs: 260, md: 380 },
              px: 3,
              textAlign: "center",
              textDecoration: "none",
              color: "#fffaf2",
              background:
                "radial-gradient(circle at 70% 20%, rgba(216,195,156,0.22), transparent 42%), linear-gradient(160deg, #102e25 0%, #1f4f3f 55%, #173a2f 100%)",
              transition: "opacity 200ms ease",
              "&:hover": { opacity: 0.92 },
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
                bgcolor: "rgba(216,195,156,0.18)",
                color: "#d8c39c",
              }}
            >
              <LocationOnOutlinedIcon sx={{ fontSize: 28 }} />
            </Box>
            <Typography
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 700,
                fontSize: { xs: "1.2rem", md: "1.45rem" },
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </Typography>
            <Typography
              sx={{
                maxWidth: "36ch",
                color: "rgba(255,250,242,0.72)",
                lineHeight: 1.6,
                fontSize: "0.95rem",
              }}
            >
              Map preview will appear once an embed URL is added. Tap to open
              this location in Google Maps.
            </Typography>
            <Typography
              sx={{
                color: "#d8c39c",
                fontWeight: 800,
                fontSize: "0.85rem",
                letterSpacing: 0.4,
              }}
            >
              {openLabel} →
            </Typography>
          </Stack>
        ) : null}
      </Box>
    </Box>
  );
};

export default ProjectMap;
