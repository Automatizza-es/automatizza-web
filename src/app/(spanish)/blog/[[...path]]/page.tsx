import { notFound, permanentRedirect } from "next/navigation";
import { BlogArticle, BlogIndex } from "@/components/blog/Blog";
import { resolveBlogRoute } from "@/lib/blog/route";
import { blogMetadata } from "@/lib/blog/metadata";
import { resolveBlogListing, type BlogSearchParams } from "@/lib/blog/pagination";
type Props = { params: Promise<{ path?: string[] }>; searchParams: Promise<BlogSearchParams> };

async function publicRequest({ params, searchParams }: Props) {
  const route = resolveBlogRoute((await params).path);
  if (!route) notFound();
  const listing = route.article ? undefined : resolveBlogListing(route.articles, route.historical, await searchParams);
  if (listing === null) notFound();
  if (listing?.redirect) permanentRedirect(listing.redirect);
  return { route, listing };
}

export async function generateMetadata(props: Props) {
  const { route, listing } = await publicRequest(props);
  const metadata = blogMetadata(route.article, route.historical);
  if (listing) {
    const canonical = `https://automatizza.es${listing.canonicalPath}`;
    metadata.alternates = { canonical };
    metadata.openGraph = { ...metadata.openGraph, url: canonical };
  }
  return metadata;
}
export default async function BlogPage(props: Props) {
  const { route, listing } = await publicRequest(props);
  return route.article ? <BlogArticle article={route.article} articles={route.articles} /> : <BlogIndex articles={route.articles} historical={route.historical} category={listing?.category} page={listing?.page} />;
}
