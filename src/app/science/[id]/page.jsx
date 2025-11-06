import { collectionNameObj, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CalendarDays, Eye } from "lucide-react";
import ShareAndSave2 from "@/components/Home/News/ShareAndSave2";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = params;

  const scienceCollection = await dbConnect(
    collectionNameObj.SCIENCE_POST_COLLECTION
  );
  const post = await scienceCollection.findOne({ _id: new ObjectId(id) });

  if (!post) {
    return {
      title: "Science Post Not Found | Natun Desh",
      description: "The requested science post was not found.",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL || "https://natundesh24.vercel.app";

  const description =
    post.content.length > 160
      ? post.content.slice(0, 160).trim() + "..."
      : post.content;

  // Keywords example: science category + tags
  const keywords = ["Science", post.category || "", ...(post.tags || [])]
    .filter(Boolean)
    .join(", ");

  // JSON-LD Structured Data for rich snippet
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    image: [post.image],
    datePublished: post.date ? new Date(post.date).toISOString() : undefined,
    dateModified: post.updatedAt
      ? new Date(post.updatedAt).toISOString()
      : undefined,
    author: {
      "@type": "Person",
      name: post.author || "Natun Desh",
    },
    publisher: {
      "@type": "Organization",
      name: "Natun Desh",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo.png`, // Replace with your real logo URL
      },
    },
    description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/science/${id}`,
    },
  };

  return {
    title: `${post.title} | Science News | Natun Desh`,
    description,
    keywords,
    authors: [{ name: post.author || "Natun Desh" }],
    creator: "Natun Desh | Md Amanullah | Salauddin",
    publisher: "Natun Desh | News Website",
    robots: { index: true, follow: true },
    alternates: {
      canonical: `${baseUrl}/science/${id}`,
    },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      url: `${baseUrl}/science/${id}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      siteName: "Natun Desh",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [post.image],
    },
    other: {
      "application/ld+json": JSON.stringify(jsonLd),
    },
  };
}

export default async function SciencePostDetailsPage({ params }) {
  const { id } = params;

  const scienceCollection = await dbConnect(
    collectionNameObj.SCIENCE_POST_COLLECTION
  );
  const post = await scienceCollection.findOne({ _id: new ObjectId(id) });

  if (!post) {
    return (
      <div className="text-center py-10 text-gray-500 text-lg">
        Post not found.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <Card className="p-6 shadow-lg rounded-2xl">
        {post.image && (
          <Image
            src={post.image}
            alt={post.title}
            width={800}
            height={450}
            className="rounded-xl mb-6"
          />
        )}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-3 items-center text-gray-500 text-sm">
            <Badge variant="secondary" className="capitalize">
              {post.category || "Science"}
            </Badge>
            <span className="flex items-center gap-1">
              <CalendarDays size={16} />
              {new Date(post.date || post.createdAt).toLocaleDateString()}
            </span>
            {post.views && (
              <span className="flex items-center gap-1">
                <Eye size={16} /> {post.views} views
              </span>
            )}
          </div>

          <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-200">
            {post.content?.split("\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <ShareAndSave2
          news={post}
          newsUrl={`${process.env.NEXT_PUBLIC_WEBSITE_URL}/science/${post._id}`}
        />
      </Card>
    </div>
  );
}
