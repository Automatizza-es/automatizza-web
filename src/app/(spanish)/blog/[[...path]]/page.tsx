import { notFound } from "next/navigation";
import { BlogArticle, BlogIndex } from "@/components/blog/Blog";
import { resolveBlogRoute } from "@/lib/blog/route";
import { blogMetadata } from "@/lib/blog/metadata";
import { archivePagination, archivePagePath } from "@/lib/blog/pagination";
type Props = { params: Promise<{ path?: string[] }>; searchParams: Promise<{ categoria?: string; pagina?: string }> };
export async function generateMetadata({ params, searchParams }: Props) {
  const route = resolveBlogRoute((await params).path);
  if (!route) notFound();
  const metadata = blogMetadata(route.article, route.historical);
  if (!route.article && route.historical) {
    const { categoria, pagina } = await searchParams;
    const total = route.articles.filter(a => a.kind === "historico" && (!categoria || a.categoria === categoria)).length;
    const { current } = archivePagination(total, Number(pagina ?? 1));
    const canonical = `https://automatizza.es${archivePagePath(current, categoria)}`;
    metadata.alternates = { canonical };
    metadata.openGraph = { ...metadata.openGraph, url: canonical };
  }
  return metadata;
}
export default async function BlogPage({ params, searchParams }: Props) {
  const route = resolveBlogRoute((await params).path);
  if (!route) notFound();
  return route.article ? <BlogArticle article={route.article} articles={route.articles} /> : <BlogIndex articles={route.articles} historical={route.historical} category={(await searchParams).categoria} page={Number((await searchParams).pagina ?? 1)} />;
}
