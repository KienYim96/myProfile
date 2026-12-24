/**
 * Prefix a `public/` path with the app's base URL.
 *
 * Static `src="/x.webp"` in templates is rewritten at build time, but bound
 * (`:src`) and script-side paths are not, so they 404 when the site is served
 * from a sub-path such as `/myProfile/` on GitHub Pages.
 */
export function usePublicAsset() {
  const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
  return (path: string) => `${base}/${path.replace(/^\//, '')}`
}
