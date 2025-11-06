import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { Card, CardContent } from "@/components/ui/card";
import { FaNewspaper, FaRegClock } from "react-icons/fa";
import { ObjectId } from "mongodb";
import Link from "next/link";
import RemoveSavedButton from "@/components/User/RemoveSavedButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Saved News | Natun Desh",
  description:
    "It is a news portal website created by nextJs. This website name is Natun Desh. On this Natun Desh news website you can find all kinds of news related to bangladesh and foreign countries. Here you can find news like: রাজনীতি, জাতীয়, শিক্ষা, আন্তর্জাতিক, সামাজিক, এ আই, খেলাধুলা, ভ্রমন, বিজ্ঞান, নাগরিক, সমাজ. And every kinds of news.",
  keywords: [
    "Natun Desh",
    "news portal website",
    "personalized news",
    "international news",
    "bangla news",
    "রাজনীতির খবর",
    "জাতিয় খবর",
    "সামাজিক খবর",
    "user dashboard",
    "খেলাধুলার খবর",
  ],
  authors: [
    {
      name: "Natun Desh",
      url: "https://natundesh24.vercel.app",
    },
  ],
  creator: "Natun Desh | Md Amanullah | Salauddin",
  publisher: "Natun Desh | News Website",
  openGraph: {
    type: "website",
    url: "https://natundesh24.vercel.app/dashboard/user",
    title: "User Dashboard | Natun Desh",
    description:
      "Manage your saved news, customize preferences, and explore the latest updates tailored for you on Your Brand Name. সকল প্রকার খবর। রাজনীতি খবর, আন্তর্জাতিক খবর, খেলাধুলার সংবাদ",
    siteName: "Natun Desh",
    images: [
      {
        url: "https://i.ibb.co.com/pjZjjwkv/user-1.png",
        width: 1200,
        height: 630,
        alt: "User Dashboard - Natun Desh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "User Dashboard | Natun Desh",
    description:
      "Manage your saved news, customize preferences, and explore the latest updates tailored for you on Your Brand Name. সকল প্রকার খবর। রাজনীতি খবর, আন্তর্জাতিক খবর, খেলাধুলার সংবাদ।",
    images: ["https://i.ibb.co.com/pjZjjwkv/user-1.png"],
  },
  alternates: {
    canonical: "https://natundesh24.vercel.app/dashboard/user",
  },
  robots: {
    index: false, // ❌ prevent indexing user dashboard (private content)
    follow: true,
    nocache: true,
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "User Dashboard",
      url: "https://natundesh24.vercel.app/dashboard/user",
      description:
        "Manage your news preferences, saved articles, and account settings on Your Natun Desh.",
      publisher: {
        "@type": "Organization",
        name: "Natun Desh",
        logo: {
          "@type": "ImageObject",
          url: "https://i.ibb.co.com/BVQTT1w5/title.png",
        },
      },
    }),
  },
};

export default async function SavedNewsPage() {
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

  // ✅ First, get the user _id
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

  const savedNewsCollection = await dbConnect(
    collectionNameObj.SAVED_NEWS_COLLECTION
  );
  const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

  // ✅ Fetch by userId
  const savedItems = await savedNewsCollection
    .find({ userId: userId })
    .toArray();

  const newsIds = savedItems.map((item) => new ObjectId(item.newsId));

  if (!newsIds.length) {
    return (
      <section className="min-h-screen p-6 ">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">
          Your Saved News
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400">
          You haven't saved any news yet.
        </p>
      </section>
    );
  }

  const savedNews = await newsCollection
    .find({ _id: { $in: newsIds } })
    .sort({ createdAt: -1 })
    .toArray();

  return (
    <section className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">
        Your Saved News
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedNews.map((news) => (
          <Card
            key={news._id}
            className="hover:shadow-lg transition duration-300"
          >
            <CardContent className="p-4">
              <Link href={`/news/${news._id}`}>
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
              <RemoveSavedButton newsId={news._id} />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
