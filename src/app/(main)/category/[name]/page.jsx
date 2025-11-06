import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 6;

export async function generateMetadata({ params, searchParams }) {
  const categoryName = decodeURIComponent(params.name).trim();
  const currentPage = parseInt(searchParams?.page || "1", 10);

  const baseUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL || "https://natundesh24.vercel.app";

  const title = `${categoryName} সম্পর্কিত সংবাদ - পৃষ্ঠা ${currentPage} | Natun Desh`;
  const description = `Natun Desh-তে ${categoryName} বিভাগে সর্বশেষ সংবাদসমূহ। পৃষ্ঠা ${currentPage}।`;

  const keywords = [
    "Natun Desh",
    categoryName,
    "খবর",
    "বাংলা সংবাদ",
    "বাংলা খবর",
  ].join(", ");

  const canonicalUrl =
    currentPage > 1
      ? `${baseUrl}/categories/${encodeURIComponent(
          categoryName
        )}?page=${currentPage}`
      : `${baseUrl}/categories/${encodeURIComponent(categoryName)}`;

  const nextPage =
    currentPage < 100 // set max page limit if you want
      ? `${baseUrl}/categories/${encodeURIComponent(categoryName)}?page=${
          currentPage + 1
        }`
      : null;

  const prevPage =
    currentPage > 1
      ? currentPage === 2
        ? `${baseUrl}/categories/${encodeURIComponent(categoryName)}`
        : `${baseUrl}/categories/${encodeURIComponent(categoryName)}?page=${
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
      link: [
        prevPage && { rel: "prev", href: prevPage },
        nextPage && { rel: "next", href: nextPage },
      ].filter(Boolean),
    },
  };
}

export default async function CategoryNewsPage({ params, searchParams }) {
  const categoryName = decodeURIComponent(params.name);
  const currentPage = parseInt(searchParams?.page || "1", 10);
  const skip = (currentPage - 1) * PAGE_SIZE;

  const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

  const totalCount = await newsCollection.countDocuments({
    category: categoryName,
  });

  const newsItems = await newsCollection
    .find({ category: categoryName })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(PAGE_SIZE)
    .toArray();

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  return (
    <main className="container mx-auto py-10 px-4 space-y-8">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white border-b pb-2 mb-6">
        {categoryName} সম্পর্কিত সকল সংবাদ
      </h2>

      {newsItems.length === 0 ? (
        <p className="text-center text-gray-500">
          এই বিভাগের কোনো সংবাদ পাওয়া যায়নি।
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsItems.map((item) => (
              <Card
                key={item._id}
                className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-800"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-4 space-y-3">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {item.shortDesc}
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500 mt-1">
                    <span>{item.author}</span>
                    <span>
                      {new Date(item.date).toLocaleDateString("bn-BD")}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.tags?.map((tag, idx) => (
                      <Badge key={idx} variant="outline">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  <Link href={`/news/${item._id}`}>
                    <Button
                      variant="link"
                      className="bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent px-0 mt-2"
                    >
                      বিস্তারিত পড়ুন →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-10 gap-2 flex-wrap">
            {Array.from({ length: totalPages }, (_, index) => {
              const pageNum = index + 1;
              return (
                <Link
                  key={pageNum}
                  href={`/categories/${encodeURIComponent(
                    categoryName
                  )}?page=${pageNum}`}
                >
                  <Button
                    variant={pageNum === currentPage ? "default" : "outline"}
                    className="w-10 h-10 p-0"
                  >
                    {pageNum}
                  </Button>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </main>
  );
}
