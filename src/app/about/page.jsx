import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export async function generateMetadata() {
  const title = "আমাদের সম্পর্কে | Natun Desh";
  const description =
    "আমরা দুইজনের ভিতর একজন ডেভেলপার এবং একজন সাংবাদিক। আমরা দুই ভাই মিলে এই প্রতিষ্ঠান টি চালাই।";

  const keywords = [
    "Natun Desh",
    "About Us",
    "আমাদের সম্পর্কে",
    "MERN Stack Developer",
    "News Reporter",
    "বাংলা সংবাদ",
  ].join(", ");

  const baseUrl =
    process.env.NEXT_PUBLIC_WEBSITE_URL || "https://natundesh24.vercel.app";

  const url = `${baseUrl}/about-us`;

  // JSON-LD structured data for organization/team
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Natun Desh",
    url,
    description,
    logo: `${baseUrl}/logo.png`,
    member: [
      {
        "@type": "Person",
        name: "মোঃ আমানউল্যাহ",
        jobTitle: "MERN Stack Developer",
        description:
          "সজল একজন অভিজ্ঞ ফুল-স্ট্যাক ডেভেলপার যিনি React এবং Node.js নিয়ে গভীরভাবে কাজ করেন। তিনি UI ডিজাইনে পারদর্শী এবং পারফরম্যান্স-ফোকাসড অ্যাপ্লিকেশন তৈরি করতে ভালোবাসেন।",
        image: `${baseUrl}/aman.png`,
      },
      {
        "@type": "Person",
        name: "সালাউদ্দিন বাবু",
        jobTitle: "News Reporter",
        description:
          "আমি সালাউদ্দিন বাবু, একজন সফল সাংবাদিক। আমি বহু বছর ধরে সাংবাদিকতা করছি। পাশা পাশি আমি একজন সোশাল এক্টিভিস্ট। মহান আল্লাহর কাছে এটাই চাওয়া তিনি যেন আমাদের সফল করেন।",
        image: `${baseUrl}/babu.jpg`,
      },
    ],
  };

  return {
    title,
    description,
    keywords,
    authors: [{ name: "Natun Desh" }],
    creator: "Natun Desh | Md Amanullah | Salauddin",
    publisher: "Natun Desh | News Website",
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Natun Desh",
      type: "website",
      images: [
        {
          url: `${baseUrl}/logo.png`,
          width: 600,
          height: 60,
          alt: "Natun Desh Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/logo.png`],
    },
    other: {
      "application/ld+json": JSON.stringify(jsonLd),
    },
  };
}

export default function AboutUsPage() {
  return (
    <main className="container mx-auto px-4 py-12 space-y-16">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent mb-4">
          আমাদের সম্পর্কে
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
          আমরা দুইজনের ভিতর একজন ডেভেলপার এবং একজন সাংবাদিক। আমরা দুই ভাই মিলে
          এই প্রতিষ্ঠান টি চালাই।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Person 1 */}
        <Card className="shadow-xl hover:shadow-2xl transition duration-300">
          <div className="flex justify-center -mt-16">
            <div className="w-40 h-40 relative rounded-full overflow-hidden border-4 border-white shadow-md ring-4 ring-orange-200 hover:ring-orange-400 transition duration-300">
              <Image
                src="/aman.png"
                alt="Person One"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          <CardContent className="p-6 mt-4 text-center space-y-3">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              মোঃ আমানউল্যাহ
            </h2>
            <Badge className="bg-blue-600 hover:bg-blue-700">
              MERN Stack Developer
            </Badge>
            <p className="text-gray-700 dark:text-gray-300">
              সজল একজন অভিজ্ঞ ফুল-স্ট্যাক ডেভেলপার যিনি React এবং Node.js নিয়ে
              গভীরভাবে কাজ করেন। তিনি UI ডিজাইনে পারদর্শী এবং
              পারফরম্যান্স-ফোকাসড অ্যাপ্লিকেশন তৈরি করতে ভালোবাসেন।
            </p>
          </CardContent>
        </Card>

        {/* Person 2 */}
        <Card className="shadow-xl hover:shadow-2xl transition duration-300">
          <div className="flex justify-center -mt-16">
            <div className="w-40 h-40 relative rounded-full overflow-hidden border-4 border-white shadow-md ring-4 ring-green-200 hover:ring-green-400 transition duration-300">
              <Image
                src="/babu.jpg"
                alt="Person Two"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          <CardContent className="p-6 mt-4 text-center space-y-3">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              সালাউদ্দিন বাবু
            </h2>
            <Badge className="bg-gradient-to-br from-[#025D3A] to-[#D22233] hover:bg-gradient-to-br from-[#025D3A] to-[#D22233]">
              News Reporter
            </Badge>
            <p className="text-gray-700 dark:text-gray-300">
              আমি সালাউদ্দিন বাবু, একজন সফল সাংবাদিক। আমি বহু বছর ধরে সাংবাদিকতা
              করছি। পাশা পাশি আমি একজন সোশাল এক্টিভিস্ট। মহান আল্লাহর কাছে এটাই
              চাওয়া তিনি যেন আমাদের সফল করেন।
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
