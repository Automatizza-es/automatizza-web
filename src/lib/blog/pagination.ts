export function archivePagination(total: number, requested = 1) {
  const pageSize = 18;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(pages, Math.max(1, Number.isSafeInteger(requested) ? requested : 1));
  return { pages, current, start: (current - 1) * pageSize, end: current * pageSize };
}

export function archivePagePath(page: number, category?: string, review = false) {
  const query = new URLSearchParams();
  if (category) query.set("categoria", category);
  if (page > 1) query.set("pagina", String(page));
  return `${review ? "/revision-blog" : "/blog"}/historico${query.size ? `?${query}` : ""}`;
}
