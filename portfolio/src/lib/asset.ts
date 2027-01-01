/** Prefix any file in /public so it resolves on GitHub Pages sub-paths. */
export const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
