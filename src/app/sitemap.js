import { collectionNameObj, dbConnect } from "@/lib/dbConnect";

// app/sitemap.js
export const revalidate = 300; // regenerate every 5 minutes

export default async function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL || "https://natundesh24.vercel.app";

  const newsCol = await dbConnect(collectionNameObj.NEWS_COLLECTION);

  // Published news
  const newsDocs = await newsCol
    .find(
      { status: "published" },
      { projection: { slug: 1, updatedAt: 1, createdAt: 1 } }
    )
    .toArray();

  const categories = await newsCol.distinct("category", {
    status: "published",
  });

  // Static pages
  const staticUrls = [
    { url: `${baseUrl}/`, lastModified: new Date() },
    { url: `${baseUrl}/news`, lastModified: new Date() },
  ];

  // Category pages
  const categoryUrls = categories.map((c) => ({
    url: `${baseUrl}/category/${encodeURIComponent(c)}`,
    lastModified: new Date(),
    changeFrequency: "hourly",
    priority: 0.7,
  }));

  // News articles
  const articleUrls = newsDocs.map((n) => ({
    url: `${baseUrl}/news/${n.slug}`,
    lastModified: n.updatedAt || n.createdAt || new Date(),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [...staticUrls, ...categoryUrls, ...articleUrls];
}
