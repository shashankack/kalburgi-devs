const CLOUDINARY_HOST = "res.cloudinary.com";

/**
 * Insert Cloudinary delivery transforms so browsers fetch smaller assets.
 * Leaves non-Cloudinary URLs unchanged.
 */
export const optimizeMediaUrl = (
  url,
  { width, height, quality = "auto", crop = "limit" } = {},
) => {
  if (!url || typeof url !== "string" || !url.includes(CLOUDINARY_HOST)) {
    return url;
  }

  if (!url.includes("/upload/")) return url;

  const transforms = [`f_auto`, `q_${quality}`];
  if (width) transforms.push(`w_${Math.round(width)}`);
  if (height) transforms.push(`h_${Math.round(height)}`);
  if (width || height) transforms.push(`c_${crop}`);

  return url.replace("/upload/", `/upload/${transforms.join(",")}/`);
};
