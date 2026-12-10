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

type ListingArticle = { kind: string; categoria: string };
export type BlogSearchParams = Record<string, string | string[] | undefined>;

// Validate the public listing before generating either metadata or content.
// Invalid categories are not real resources; invalid page numbers redirect to
// the same normalized page used by the paginator and canonical.
export function resolveBlogListing(articles: readonly ListingArticle[], historical: boolean, query: BlogSearchParams) {
  if (Array.isArray(query.categoria) || Array.isArray(query.pagina)) return null;
  const category = query.categoria || undefined;
  const items = articles.filter(article => article.kind === (historical ? "historico" : "actual"));
  if (category && !items.some(article => article.categoria === category)) return null;
  const total = items.filter(article => !category || article.categoria === category).length;
  const { current } = archivePagination(historical ? total : 0, Number(query.pagina ?? 1));
  const canonicalPath = historical ? archivePagePath(current, category) : `/blog${category ? `?categoria=${encodeURIComponent(category)}` : ""}`;
  const needsRedirect = query.categoria === "" ||
    (query.pagina !== undefined && (!historical || query.pagina !== (current > 1 ? String(current) : undefined)));
  // Keep attribution and unrelated query parameters when normalizing a URL.
  const destination = new URL(canonicalPath, "https://automatizza.es");
  for (const [key, value] of Object.entries(query)) {
    if (key === "categoria" || key === "pagina" || value === undefined) continue;
    for (const item of Array.isArray(value) ? value : [value]) destination.searchParams.append(key, item);
  }
  return { category, page: current, canonicalPath, redirect: needsRedirect ? `${destination.pathname}${destination.search}` : undefined };
}
