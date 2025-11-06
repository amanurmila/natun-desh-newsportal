import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import CommentsSection from "@/components/Home/Comments/CommentsSection";
import ShareAndSave from "@/components/Home/News/ShareAndSave";
import Link from "next/link";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = params;
  const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
  const news = await newsCollection.findOne({ _id: new ObjectId(id) });

  if (!news) {
    return {
      title: "News Not Found | Natun Desh",
      description: "The news you are looking for is not available.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL || "https://natundesh24.vercel.app";

  const description =
    news.content.length > 150
      ? news.content.slice(0, 150).trim() + "..."
      : news.content;

  const keywords = ["Natun Desh", news.category, ...(news.tags || [])];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: news.title,
    image: [news.image],
    datePublished: news.date ? new Date(news.date).toISOString() : undefined,
    dateModified: news.updatedAt
      ? new Date(news.updatedAt).toISOString()
      : undefined,
    author: {
      "@type": "Person",
      name: news.author || "Natun Desh",
    },
    publisher: {
      "@type": "Organization",
      name: "Natun Desh",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logos/title.png`,
      },
    },
    description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/news/${id}`,
    },
  };

  return {
    title: news.title + " | Natun Desh",
    description,
    keywords: keywords.join(", "),
    authors: [{ name: news.author || "Natun Desh" }],
    creator: "Natun Desh | Md Amanullah | Salauddin",
    publisher: "Natun Desh | News Website",
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `${baseUrl}/news/${id}`,
    },
    openGraph: {
      title: news.title,
      description,
      type: "article",
      url: `${baseUrl}/news/${id}`,
      images: [
        {
          url: news.image,
          width: 1200,
          height: 630,
          alt: news.title,
        },
      ],
      siteName: "Natun Desh",
    },
    twitter: {
      card: "summary_large_image",
      title: news.title,
      description,
      images: [news.image],
    },
    other: {
      "application/ld+json": JSON.stringify(jsonLd),
    },
  };
}

export default async function NewsDetailsPage({ params }) {
  const { id } = params;

  let news = null;
  let similarNews = [];

  try {
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
    news = await newsCollection.findOne({ _id: new ObjectId(id) });

    if (!news) return notFound();

    similarNews = await newsCollection
      .find({ category: news.category, _id: { $ne: new ObjectId(id) } })
      .sort({ date: -1 })
      .limit(4)
      .toArray();
  } catch (error) {
    console.error("Error fetching news:", error);
  }

  if (!news) {
    return (
      <div className="container mx-auto py-20 text-center text-red-600">
        খবরটি পাওয়া যায়নি।
      </div>
    );
  }

  const commentsCollection = await dbConnect("comments");

  const rawComments = await commentsCollection
    .find({ newsId: id })
    .sort({ createdAt: -1 })
    .toArray();

  const comments = rawComments.map((c) => ({
    _id: c._id.toString(),
    userName: c.userName,
    content: c.content,
    likes: c.likes || [],
    dislikes: c.dislikes || [],
    createdAt: c.createdAt,
  }));

  return (
    <main className="container mx-auto px-4 py-10 max-w-5xl space-y-8">
      {/* Title */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-snug">
          {news.title}
        </h1>
        <div className="mt-2 text-sm text-gray-500 dark:text-gray-400 flex flex-wrap justify-center items-center gap-4 md:gap-6">
          <span className="whitespace-nowrap">
            লেখকঃ {news.author || "অজানা"}
          </span>
          <span className="whitespace-nowrap">
            প্রকাশিতঃ{" "}
            {news.date
              ? new Date(news.date).toLocaleDateString("bn-BD", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "তারিখ অজানা"}
          </span>
          <div className="flex-shrink-0">
            <ShareAndSave
              news={news}
              newsUrl={`${process.env.NEXT_PUBLIC_WEBSITE_URL}/news/${news._id}`}
            />
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="relative w-full min-h-[300px] md:min-h-[500px] rounded-lg overflow-hidden shadow-md">
        <Image
          src={news.image}
          alt={news.title}
          fill
          priority
          className="object-contain"
          unoptimized
        />
      </div>

      {/* Content */}
      <article className="prose prose-lg dark:prose-invert max-w-none">
        {news.content.split("\n").map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </article>

      {/* Tags */}
      {news.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-4 border-t dark:border-gray-700">
          {news.tags.map((tag, index) => (
            <Badge key={index} variant="outline">
              #{tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Footer info */}
      <div className="pt-6 text-sm text-gray-400 flex justify-between items-center border-t border-dashed dark:border-gray-700">
        <span>বিভাগ: {news.category}</span>
        <span>
          আপডেটঃ{" "}
          {news.updatedAt
            ? new Date(news.updatedAt).toLocaleDateString("bn-BD", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : "নেই"}
        </span>
      </div>

      {/* Comments Section */}
      <CommentsSection
        newsId={news._id.toString()}
        initialComments={comments}
      />

      {/* Similar News Section */}
      {similarNews.length > 0 && (
        <section className="pt-10 border-t dark:border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
            একই বিভাগের আরও খবর
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {similarNews.map((item) => (
              <div key={item._id} className="flex gap-4">
                <div className="relative w-32 h-20 flex-shrink-0 rounded overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex flex-col justify-between">
                  <Link
                    href={`/news/${item._id}`}
                    className="text-sm font-medium text-gray-900 dark:text-white hover:underline"
                  >
                    {item.title.length > 60
                      ? item.title.slice(0, 60) + "..."
                      : item.title}
                  </Link>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.date
                      ? new Date(item.date).toLocaleDateString("bn-BD", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : "তারিখ অজানা"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
