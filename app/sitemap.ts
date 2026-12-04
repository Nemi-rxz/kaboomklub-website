import type { MetadataRoute } from "next";
import {
  getPosts,
  getArtists,
  getPublicSiteConfig,
} from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const config = await getPublicSiteConfig();
  const base = (config.baseUrl?.trim() || "https://www.kaboomklub.com").replace(/\/$/, "");
  const now = new Date();

  // Indexable, stable top-level routes. Utility pages (/search) and
  // duplicate aliases (/videos) are intentionally excluded.
  const staticPaths = [
    "/",
    "/music",
    "/entertainment",
    "/culture",
    "/business",
    "/features",
    "/stories",
    "/artists",
    "/playlists",
    "/video",
    "/events",
    "/newsletter",
    "/about",
    "/contact",
    "/advertise",
    "/services",
    "/submit",
    "/privacy",
    "/cookie-policy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1.0 : 0.7,
  }));

  const [posts, artists] = await Promise.all([
    getPosts().catch(() => []),
    getArtists().catch(() => []),
  ]);

  const categoryPaths = ["music", "entertainment", "culture", "business", "features"];
  const categoryEntries: MetadataRoute.Sitemap = categoryPaths.map((c) => ({
    url: `${base}/category/${c}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const storyEntries: MetadataRoute.Sitemap = posts.map((p) => {
    const updated = p.updatedDate ? new Date(String(p.updatedDate)) : p.date ? new Date(String(p.date)) : now;
    return {
      url: `${base}/story/${p.slug}`,
      lastModified: Number.isNaN(updated.getTime()) ? now : updated,
      changeFrequency: "monthly",
      priority: 0.9,
    };
  });

  const artistEntries: MetadataRoute.Sitemap = artists.map((a) => ({
    url: `${base}/artists/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...storyEntries,
    ...artistEntries,
  ];
}
