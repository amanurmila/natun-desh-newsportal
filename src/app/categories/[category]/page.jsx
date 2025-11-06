import { collectionNameObj, dbConnect } from "@/lib/dbConnect";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 6;

export async function generateMetadata({ params, searchParams }) {
  const { category } = params;
  const categoryDecoded = decodeURIComponent(category).trim();

  const currentPage = parseInt(searchParams?.page || "1", 10);

  // Basic title and description
  const title = `News in ${categoryDecoded} - Page ${currentPage} | Natun Desh`;
  const description = `Latest news articles in the category '${categoryDecoded}' on Natun Desh. Page ${currentPage} of news for you.`;

  // Keywords (can be enhanced/customized)
  const keywords = [
    "Natun Desh",
    categoryDecoded,
    "news",
    "বাংলা খবর",
    "খবর",
  ].join(", ");

  // Base URL from env
  const baseUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL || "https://natundesh24.vercel.app";

  // Construct canonical URL
  const canonicalUrl =
    currentPage > 1
      ? `${baseUrl}/categories/${encodeURIComponent(
          categoryDecoded
        )}?page=${currentPage}`
      : `${baseUrl}/categories/${encodeURIComponent(categoryDecoded)}`;

  // Add pagination links for SEO
  const nextPage =
    currentPage < 100 // arbitrary max for example
      ? `${baseUrl}/categories/${encodeURIComponent(categoryDecoded)}?page=${
          currentPage + 1
        }`
      : null;
  const prevPage =
    currentPage > 1
      ? currentPage === 2
        ? `${baseUrl}/categories/${encodeURIComponent(categoryDecoded)}`
        : `${baseUrl}/categories/${encodeURIComponent(categoryDecoded)}?page=${
            currentPage - 1
          }`
      : null;

  return {
    title,
    description,
    keywords,
    authors: [{ name: "Natun Desh" }],
    creator: "Natun Desh | Md Amanullah | Salauddin",
    publisher: "Natun Desh | News Website",
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Natun Desh",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    other: {
      // Pagination links for crawlers
      link: [
        prevPage && { rel: "prev", href: prevPage },
        nextPage && { rel: "next", href: nextPage },
      ].filter(Boolean),
    },
  };
}

export default async function CategoryPage({ params, searchParams }) {
  const { category } = params;
  const categoryDecoded = decodeURIComponent(category).trim();

  const currentPage = parseInt(searchParams?.page || "1", 10);
  const skip = (currentPage - 1) * PAGE_SIZE;

  try {
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

    const totalCount = await newsCollection.countDocuments({
      category: categoryDecoded,
    });

    const newsList = await newsCollection
      .find({ category: categoryDecoded })
      .sort({ date: -1 })
      .skip(skip)
      .limit(PAGE_SIZE)
      .toArray();

    const totalPages = Math.ceil(totalCount / PAGE_SIZE);

    if (!newsList.length) {
      return (
        <main className="p-6 max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold mb-6 bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent">
            No news found in category: {categoryDecoded}
          </h1>
        </main>
      );
    }

    return (
      <main className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent capitalize">
          {categoryDecoded}
        </h1>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {newsList.map((news) => (
            <Link
              key={news._id.toString()}
              href={`/news/${news._id}`}
              className="border rounded-lg p-4 hover:shadow-md"
            >
              <Image
                src={news.image}
                alt={news.title}
                width={400}
                height={200}
                className="w-full h-40 object-cover mb-3 rounded"
              />
              <h2 className="text-lg font-semibold">{news.title}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {news.shortDesc?.slice(0, 100)}...
              </p>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-10 space-x-2">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNum = index + 1;
            return (
              <Link
                key={pageNum}
                href={`/categories/${encodeURIComponent(
                  categoryDecoded
                )}?page=${pageNum}`}
                className={`px-4 py-2 rounded border ${
                  pageNum === currentPage
                    ? "bg-gradient-to-br from-[#025D3A] to-[#D22233] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {pageNum}
              </Link>
            );
          })}
        </div>
      </main>
    );
  } catch (error) {
    console.error("Error fetching news by category:", error);
    return (
      <main className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-red-600">
          Error loading category page
        </h1>
      </main>
    );
  }
}
