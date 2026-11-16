/* Prefixes files in client/public with the site's base path, so images keep working if the site is served from a subfolder (e.g. GitHub Pages). */
export function asset(path: string) {
  return path.startsWith("/") ? import.meta.env.BASE_URL.replace(/\/$/, "") + path : path;
}
