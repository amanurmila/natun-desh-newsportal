import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import NewsList from "./NewsList";

export const dynamic = "force-dynamic";

export default async function FeaturedNews() {
  const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
  const news = await newsCollection.find({}).sort({ createdAt: -1 }).toArray();

  // Convert _id to string and dates to ISO strings to avoid serialization issues
  const plainNews = news.map((item) => {
    // Convert _id to string
    const _id = item._id.toString();

    // Try to convert createdAt and date to ISO strings safely
    const createdAt = item.createdAt
      ? new Date(item.createdAt).toISOString()
      : null;

    const date = item.date ? new Date(item.date).toISOString() : null;

    return {
      ...item,
      _id,
      createdAt,
      date,
    };
  });

  const groupedNews = plainNews.reduce((acc, item) => {
    const category = item.category || "Uncategorized";
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return <NewsList groupedNews={groupedNews} />;
}
