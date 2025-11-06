import Link from "next/link";
import { cn } from "@/lib/utils";
import { getServerSession } from "next-auth";
import { headers } from "next/headers";
import { Apple, Grid } from "lucide-react";
import { authOptions } from "@/lib/authOptions";

const routes = [
  { name: "Saved News", href: "/dashboard/user", icon: Grid },
  { name: "Saved Science", href: "/dashboard/user/saved-science", icon: Apple },
];

// app/dashboard/user/layout.js (or layout.tsx)
export const metadata = {
  title: "User Dashboard | Natun Desh",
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

export default async function UserLayout({ children }) {
  // Get session server-side
  const session = await getServerSession(authOptions);
  const name = session?.user?.name;
  const firstName = name ? name.split(" ")[0] : "User";

  // Get current pathname from headers (since no usePathname in server components)
  const currentUrl = (await headers().get("x-url")) || ""; // requires middleware to set x-url OR use request object
  // Alternatively, just rely on Link highlighting via CSS

  return (
    <div className="min-h-screen p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Sidebar */}
        <div className="md:col-span-1 rounded-2xl shadow-md p-4">
          <h2 className="text-xl font-semibold mb-4">
            Welcome{" "}
            <span className="font-extrabold bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent">
              {firstName}!
            </span>
          </h2>
          <ul className="space-y-2">
            {routes.map(({ name, href, icon: Icon }) => {
              const isActive = currentUrl === href;
              return (
                <li key={name}>
                  <Link
                    href={href}
                    className={cn(
                      "flex items-center space-x-2 p-3 rounded-xl transition-all",
                      isActive
                        ? "bg-orange-200 bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent font-semibold"
                        : "hover:bg-gray-500"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Main content */}
        <div className="md:col-span-3 rounded-2xl shadow-md p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
