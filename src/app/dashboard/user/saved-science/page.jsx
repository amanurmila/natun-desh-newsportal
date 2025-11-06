import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { Card, CardContent } from "@/components/ui/card";
import { FaNewspaper, FaRegClock } from "react-icons/fa";
import { ObjectId } from "mongodb";
import Link from "next/link";
import RemoveSavedButton2 from "@/components/User/RemoveSavedButton2";

export const dynamic = "force-dynamic";

export default async function SavedScience() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Please log in to view your saved news.
        </p>
      </div>
    );
  }

  // 1️⃣ Get the user _id
  const usersCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);
  const user = await usersCollection.findOne({ email: session.user.email });

  if (!user?._id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600 dark:text-gray-300">
          User not found.
        </p>
      </div>
    );
  }

  const userId = user._id;

  // 2️⃣ Get saved science posts and the actual news
  const savedScienceCollection = await dbConnect(
    collectionNameObj.SAVED_SCIENCE_POST
  );
  const newsCollection = await dbConnect(
    collectionNameObj.SCIENCE_POST_COLLECTION
  );

  // Fetch saved items by userId
  const savedItems = await savedScienceCollection
    .find({ userId: new ObjectId(userId) })
    .toArray();

  if (!savedItems.length) {
    return (
      <section className="min-h-screen p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">
          Your Saved Science Post
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400">
          You haven't saved any science post yet.
        </p>
      </section>
    );
  }

  // Extract newsIds (already ObjectId)
  const newsIds = savedItems.map((item) => new ObjectId(item.newsId));

  // Fetch the actual news
  const savedNews = await newsCollection
    .find({ _id: { $in: newsIds } })
    .sort({ createdAt: -1 })
    .toArray();

  if (!savedNews.length) {
    return (
      <section className="min-h-screen p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">
          Your Saved Science Post
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400">
          No post found for your saved posts.
        </p>
      </section>
    );
  }

  // 3️⃣ Render the saved news
  return (
    <section className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">
        Your Saved Science Post
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedNews.map((news) => (
          <Card
            key={news._id}
            className="hover:shadow-lg transition duration-300"
          >
            <CardContent className="p-4">
              <Link href={`/science/${news._id}`}>
                <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100 hover:underline">
                  <FaNewspaper className="inline-block mr-2 text-orange-500" />
                  {news.title}
                </h2>
              </Link>
              <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-2">
                {news.description}
              </p>
              <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <FaRegClock />
                {news.date
                  ? new Date(news.date).toLocaleDateString()
                  : "Unknown date"}
              </div>
              <RemoveSavedButton2 newsId={news._id} />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
