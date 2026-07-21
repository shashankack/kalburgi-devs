import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { Link as RouterLink } from "react-router-dom";

/**
 * Reusable advertising popup.
 *
 * Controlled: pass `open` + `onClose`.
 * Uncontrolled: omit `open`, set `delay` / `storageKey` to auto-show once.
 */
const PromoPopup = ({
  open: openProp,
  onClose,
  delay = 0,
  storageKey,
  ready = true,
  eyebrow = "Now available",
  title = "Explore our plots",
  description = "Browse Kalburgi developments across Hubli–Dharwad and reserve a site visit.",
  ctaLabel = "View projects",
  ctaHref = "/#portfolio",
  onCtaClick,
  secondaryLabel = "Maybe later",
  image,
  imageAlt = "",
}) => {
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isOpen = isControlled ? Boolean(openProp) : internalOpen;

  useEffect(() => {
    if (isControlled || !ready) return undefined;
    if (storageKey && sessionStorage.getItem(storageKey) === "1") {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setInternalOpen(true);
    }, Math.max(0, delay));

    return () => window.clearTimeout(timer);
  }, [delay, isControlled, ready, storageKey]);

  const handleClose = () => {
    if (storageKey) {
      sessionStorage.setItem(storageKey, "1");
    }
    if (!isControlled) {
      setInternalOpen(false);
    }
    onClose?.();
  };

  const handleCta = (event) => {
    onCtaClick?.(event);
    handleClose();
  };

  const ctaIsHash = typeof ctaHref === "string" && ctaHref.includes("#");
  const ctaIsRoute =
    typeof ctaHref === "string" &&
    ctaHref.startsWith("/") &&
    !ctaHref.startsWith("//");

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth={false}
      TransitionProps={{ timeout: reduceMotion ? 0 : 280 }}
      aria-labelledby="promo-popup-title"
      aria-describedby="promo-popup-description"
      slotProps={{
        backdrop: {
          sx: { bgcolor: "rgba(7, 27, 21, 0.72)" },
        },
        paper: {
          sx: {
            m: { xs: 1.5, sm: 2 },
            width: "min(920px, calc(100vw - 24px))",
            maxWidth: "100%",
            borderRadius: { xs: "28px 16px 28px 16px", md: "36px 18px 36px 18px" },
            overflow: "hidden",
            bgcolor: "#fffaf2",
            backgroundImage: "none",
            boxShadow: "0 28px 80px rgba(7, 27, 21, 0.35)",
          },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: image ? "0.95fr 1.05fr" : "1fr",
          },
          minHeight: { md: image ? 420 : "auto" },
        }}
      >
        <IconButton
          aria-label="Close promotion"
          onClick={handleClose}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 2,
            color: image ? { xs: "#fffaf2", md: "#143228" } : "#143228",
            bgcolor: image
              ? {
                  xs: "rgba(7,27,21,0.35)",
                  md: "rgba(255,250,242,0.85)",
                }
              : "rgba(31,79,63,0.08)",
            "&:hover": {
              bgcolor: image
                ? {
                    xs: "rgba(7,27,21,0.5)",
                    md: "rgba(255,250,242,1)",
                  }
                : "rgba(31,79,63,0.14)",
            },
          }}
        >
          <CloseRoundedIcon />
        </IconButton>

        {image ? (
          <Box
            sx={{
              position: "relative",
              minHeight: { xs: 180, sm: 220, md: "100%" },
              backgroundColor: "#173a2f",
              backgroundImage: `linear-gradient(180deg, rgba(7,27,21,0.15) 0%, rgba(7,27,21,0.55) 100%), url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            role="img"
            aria-label={imageAlt || title}
          />
        ) : null}

        <Stack
          spacing={{ xs: 1.75, md: 2.25 }}
          sx={{
            justifyContent: "center",
            p: { xs: 2.75, sm: 3.5, md: 4.5 },
            pr: { md: 5 },
          }}
        >
          {eyebrow ? (
            <Typography
              component="p"
              sx={{
                m: 0,
                color: "primary.main",
                fontWeight: 800,
                fontSize: "0.72rem",
                letterSpacing: 1.6,
                textTransform: "uppercase",
              }}
            >
              {eyebrow}
            </Typography>
          ) : null}

          <Typography
            id="promo-popup-title"
            component="h2"
            sx={{
              m: 0,
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 700,
              fontSize: { xs: "1.65rem", sm: "1.9rem", md: "2.15rem" },
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#143228",
              maxWidth: "16ch",
            }}
          >
            {title}
          </Typography>

          {description ? (
            <Typography
              id="promo-popup-description"
              sx={{
                m: 0,
                color: "text.secondary",
                fontSize: { xs: "0.95rem", md: "1.02rem" },
                lineHeight: 1.55,
                maxWidth: "38ch",
              }}
            >
              {description}
            </Typography>
          ) : null}

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.25}
            sx={{ pt: 0.5 }}
          >
            <Button
              variant="contained"
              color="primary"
              endIcon={<ArrowOutwardRoundedIcon />}
              onClick={handleCta}
              {...(ctaIsRoute
                ? {
                    component: RouterLink,
                    to: ctaHref,
                  }
                : ctaIsHash
                  ? { href: ctaHref, component: "a" }
                  : ctaHref
                    ? { href: ctaHref, component: "a" }
                    : {})}
              sx={{
                px: 2.5,
                py: 1.15,
                fontWeight: 800,
                letterSpacing: 0.4,
                borderRadius: 2,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": { boxShadow: "none" },
              }}
            >
              {ctaLabel}
            </Button>

            {secondaryLabel ? (
              <Button
                variant="text"
                onClick={handleClose}
                sx={{
                  px: 2,
                  py: 1.15,
                  fontWeight: 700,
                  color: "text.secondary",
                  textTransform: "none",
                  borderRadius: 2,
                  "&:hover": {
                    bgcolor: "rgba(31,79,63,0.06)",
                    color: "primary.main",
                  },
                }}
              >
                {secondaryLabel}
              </Button>
            ) : null}
          </Stack>
        </Stack>
      </Box>
    </Dialog>
  );
};

export default PromoPopup;
