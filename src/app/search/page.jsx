import SearchResultItem from "@/components/Navbar/SearchResultItem";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";

export const dynamic = "force-dynamic"; // force server-side render

export async function generateMetadata({ searchParams }) {
  const q = searchParams.q || "";

  // Title and description based on search query
  const title = q
    ? `Search results for "${q}" | Natun Desh`
    : "Search | Natun Desh";

  const description = q
    ? `Showing search results for "${q}" on Natun Desh news portal. Find the latest news related to your search.`
    : "Search news on Natun Desh portal.";

  // Robots: typically search result pages should be noindexed to avoid SEO issues
  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: `${
        process.env.NEXT_PUBLIC_WEBSITE_URL
      }/search?q=${encodeURIComponent(q)}`,
    },
    openGraph: {
      title,
      description,
      url: `${
        process.env.NEXT_PUBLIC_WEBSITE_URL
      }/search?q=${encodeURIComponent(q)}`,
      siteName: "Natun Desh",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function SearchPage({ searchParams }) {
  const q = searchParams.q || "";

  const collection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

  const results = await collection
    .find({ title: { $regex: q, $options: "i" } })
    .limit(20)
    .toArray();

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Showing results for: <span className="text-blue-600">"{q}"</span>
      </h2>

      {results.length === 0 ? (
        <p>No news found.</p>
      ) : (
        <ul className="space-y-4">
          {results.map((news) => (
            <SearchResultItem key={news._id} news={news} />
          ))}
        </ul>
      )}
    </div>
  );
}
