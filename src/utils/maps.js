/**
 * Google Maps helpers.
 *
 * Per project in en.js:
 * - mapUrl      → “Open in Google Maps” (share / short / search links OK)
 * - mapEmbedUrl → iframe preview (prefer official /maps/embed?pb=... links)
 */

export const isGoogleMapsShortUrl = (mapUrl) => {
  if (!mapUrl || typeof mapUrl !== "string") return false;
  try {
    const { hostname } = new URL(mapUrl.trim());
    return (
      hostname === "maps.app.goo.gl" ||
      hostname === "goo.gl" ||
      hostname.endsWith(".app.goo.gl")
    );
  } catch {
    return /maps\.app\.goo\.gl|goo\.gl\/maps/i.test(mapUrl);
  }
};

/**
 * Normalize an embed URL for the iframe.
 * Prefer pasting Google’s “Embed a map” URL. Full place/search URLs are converted when possible.
 * Short links cannot be embedded and return "".
 */
export const toGoogleMapsEmbedUrl = (mapEmbedUrl) => {
  if (!mapEmbedUrl || typeof mapEmbedUrl !== "string") return "";

  const trimmed = mapEmbedUrl.trim();
  if (!trimmed) return "";

  if (isGoogleMapsShortUrl(trimmed)) return "";

  try {
    const url = new URL(trimmed);

    if (
      url.pathname.includes("/embed") ||
      url.searchParams.get("output") === "embed"
    ) {
      return trimmed;
    }

    const atMatch = trimmed.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/);
    if (atMatch) {
      const [, lat, lng] = atMatch;
      return `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
    }

    const query =
      url.searchParams.get("q") ||
      url.searchParams.get("query") ||
      (() => {
        const placePart = url.pathname.split("/place/")[1];
        if (!placePart) return "";
        return decodeURIComponent(placePart.split("/")[0].replace(/\+/g, " "));
      })();

    if (query) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
    }

    return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&z=15&output=embed`;
  } catch {
    return "";
  }
};
