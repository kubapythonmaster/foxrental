/** Prefiks ścieżek — względny (`./`), działa na nazwa.pl i GitHub Pages. */
export function asset(path) {
  const clean = String(path).replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
