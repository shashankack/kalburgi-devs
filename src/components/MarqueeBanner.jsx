import { useMemo } from "react";
import { Box, Typography, useMediaQuery } from "@mui/material";

/**
 * Infinite text marquee strip.
 *
 * @param {string[]} words - Phrases cycled across the banner
 * @param {string} [word] - Single phrase fallback (used if `words` is empty)
 * @param {string} bgColor - Banner background
 * @param {string} color - Text color
 * @param {number} speed - Seconds for one full loop (lower = faster)
 * @param {"left"|"right"} direction - Scroll direction
 * @param {boolean} pauseOnHover - Pause animation while hovered
 * @param {string} [separator] - Glyph between items
 * @param {number} [repeat] - How many times the `words` sequence is duplicated per track half
 */
const MarqueeBanner = ({
  words,
  word = "Kalburgi Developers",
  bgColor = "#d8c39c",
  color = "#102e25",
  speed = 28,
  direction = "left",
  pauseOnHover = true,
  separator = "✦",
  repeat = 4,
}) => {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const sequence = useMemo(() => {
    const source = (Array.isArray(words) ? words : [])
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);

    if (source.length) return source;
    return [word].filter(Boolean);
  }, [words, word]);

  const items = useMemo(() => {
    const copies = Math.max(1, repeat);
    return Array.from({ length: copies }, () => sequence).flat();
  }, [sequence, repeat]);

  const animName =
    direction === "right" ? "marqueeBannerRight" : "marqueeBannerLeft";
  const label = sequence.join(" · ");

  const segment = (
    <Box
      aria-hidden="true"
      sx={{
        display: "flex",
        flexShrink: 0,
        alignItems: "center",
        gap: { xs: 3, md: 4.5 },
        pr: { xs: 3, md: 4.5 },
      }}
    >
      {items.map((text, index) => (
        <Box
          key={`${text}-${index}`}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 3, md: 4.5 },
            flexShrink: 0,
          }}
        >
          <Typography
            component="span"
            sx={{
              m: 0,
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 800,
              fontSize: { xs: "0.78rem", sm: "0.88rem", md: "0.95rem" },
              letterSpacing: { xs: 2.2, md: 3.2 },
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              color,
              lineHeight: 1,
            }}
          >
            {text}
          </Typography>
          <Box
            component="span"
            sx={{
              color,
              opacity: 0.45,
              fontSize: { xs: "0.65rem", md: "0.75rem" },
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            {separator}
          </Box>
        </Box>
      ))}
    </Box>
  );

  return (
    <Box
      component="aside"
      aria-label={label}
      sx={{
        width: "100%",
        overflow: "hidden",
        bgcolor: bgColor,
        color,
        borderTop: "1px solid rgba(0,0,0,0.06)",
        py: { xs: 1.15, md: 1.35 },
        userSelect: "none",
        "@keyframes marqueeBannerLeft": {
          from: { transform: "translate3d(0,0,0)" },
          to: { transform: "translate3d(-50%,0,0)" },
        },
        "@keyframes marqueeBannerRight": {
          from: { transform: "translate3d(-50%,0,0)" },
          to: { transform: "translate3d(0,0,0)" },
        },
        ...(pauseOnHover && !reduceMotion
          ? {
              "&:hover .marquee-track": {
                animationPlayState: "paused",
              },
            }
          : null),
      }}
    >
      <Box
        className="marquee-track"
        sx={{
          display: "flex",
          width: "max-content",
          willChange: reduceMotion ? "auto" : "transform",
          animation: reduceMotion
            ? "none"
            : `${animName} ${Math.max(4, speed)}s linear infinite`,
        }}
      >
        {segment}
        {segment}
      </Box>
    </Box>
  );
};

export default MarqueeBanner;
