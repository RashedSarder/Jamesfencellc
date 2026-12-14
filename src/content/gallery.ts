export type ProjectPhoto = {
  /** Path under /public, e.g. "/gallery/cedar-privacy-backyard.jpg" */
  src: string;
  /** Describe what is in the photo. Used by screen readers and search engines. */
  alt: string;
  /** Optional short caption shown under the enlarged photo. */
  caption?: string;
};

/**
 * ONLY photos of jobs James Construction and Fencing actually completed, with
 * the owner's permission. No stock photos here — this section presents them as
 * the company's own work. While the list is empty the site links to Facebook.
 */
export const projectPhotos: ProjectPhoto[] = [];
