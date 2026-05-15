/**
 * Local hero art (bundled under /public) so the image always resolves
 * without depending on remote CDNs or `/_next/image` remote fetch.
 */
export type HeroTabKey = "Personal" | "Compatibility" | "Child";

export const HERO_SIDE_IMAGE = {
  src: "/images/hero-matrix.jpg",
  alt: "Calm horizon — a visual anchor for the Matrix workspace",
  caption: "A quiet moment before the numbers speak.",
} as const;
