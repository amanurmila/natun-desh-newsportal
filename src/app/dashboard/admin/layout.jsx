import AdminSidebar from "@/components/Admin/AdminSidebar";

export const metadata = {
  title: "Admin Dashboard | Natun Desh",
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
    "admin dashboard",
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
    title: "Admin Dashboard | Natun Desh",
    description:
      "Manage your saved news, customize preferences, and explore the latest updates tailored for you on Your Brand Name. সকল প্রকার খবর। রাজনীতি খবর, আন্তর্জাতিক খবর, খেলাধুলার সংবাদ",
    siteName: "Natun Desh",
    images: [
      {
        url: "https://i.ibb.co.com/pjZjjwkv/user-1.png",
        width: 1200,
        height: 630,
        alt: "Admin Dashboard - Natun Desh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admin Dashboard | Natun Desh",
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
      name: "Admin Dashboard",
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

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Sidebar */}
        <AdminSidebar />

        {/* Main Content */}
        <div className="md:col-span-3 rounded-2xl shadow-md p-4">
          {children}
        </div>
      </div>
    </div>
  );
}
