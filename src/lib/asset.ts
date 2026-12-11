/** Prefixes a /public path with the deploy base path (needed for GitHub Pages project sites). */
export const asset = (path: string) =>
  !path || /^https?:\/\//.test(path) ? path : `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
