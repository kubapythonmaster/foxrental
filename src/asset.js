/** Prefiks ścieżek pod GitHub Pages (`/foxrental/`) i lokalnie (`/`). */
export function asset(path) {
  const clean = String(path).replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
