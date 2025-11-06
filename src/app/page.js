// app/page.js (Home page)
import Marquee2 from "@/components/Home/Marquee2";
import MarqueeBar from "@/components/Home/MarqueeBar";
import FeaturedNews from "@/components/Home/News/FeaturedNews";

export const dynamic = "force-dynamic";

// SEO Metadata
export const metadata = {
  title: "Natun Desh | A Online News Portal",
  description:
    "Get the latest breaking news, sports, politics, and entertainment updates from Khulna and Bangladesh.",
  keywords: [
    "Bangladesh news",
    "Khulna news",
    "Bangladeshi newspaper",
    "breaking news",
    "latest news",
  ],
  openGraph: {
    title: "Natun Desh - Latest News",
    description:
      "Stay updated with the latest news from Khulna and Bangladesh.",
    url: "https://natundesh24.vercel.app",
    siteName: "Natun Desh",
    images: [
      {
        url: "https://natundesh24.vercel.app", // replace with your OG image
        width: 1200,
        height: 630,
        alt: "Natun Desh News",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Natun Desh - Latest News",
    description:
      "Stay updated with the latest news from Khulna and Bangladesh.",
    creator: "@GlobalKhulna", // your Twitter handle
    images: ["https://natundesh24.vercel.app"],
  },
};

export default function Home() {
  return (
    <div className="mt-[350px] md:mt-72">
      <div className="my-4">
        <Marquee2 />
      </div>
      <div className="my-4">
        <MarqueeBar />
      </div>
      <div>
        <FeaturedNews />
      </div>
    </div>
  );
}
