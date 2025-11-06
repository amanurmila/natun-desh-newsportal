// app/layout.js
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import AuthContextWrapper from "@/components/AuthContextWrapper";
import RenderNavbar from "@/components/Navbar/RenderNavbar";
import RenderFooter from "@/components/Footer/RenderFooter";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "Natun Desh",
  description:
    "Stay updated with the latest news from Khulna and Bangladesh. Breaking news, sports, politics, and more.",
  keywords: [
    "Bangladesh news",
    "Khulna news",
    "Bangladeshi newspaper",
    "breaking news",
    "latest news",
  ],
  authors: [{ name: "Natun Desh Team" }],
  creator: "Natun Desh",
  publisher: "Natun Desh",
  metadataBase: new URL("https://natundesh24.vercel.app"),
  openGraph: {
    title: "Natun Desh",
    description:
      "Stay updated with the latest news from Khulna and Bangladesh. Breaking news, sports, politics, and more.",
    url: "https://natundesh24.vercel.app",
    siteName: "Natun Desh",
    images: [
      {
        url: "https://natundesh24.vercel.app",
        width: 1200,
        height: 630,
        alt: "Natun Desh Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Natun Desh",
    description:
      "Stay updated with the latest news from Khulna and Bangladesh.",
    creator: "@GlobalKhulna", // your Twitter handle
    images: ["https://natundesh24.vercel.app"], // same OG image
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="mt-80 md:mt-64">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthContextWrapper>
            <RenderNavbar />
            <main className="w-full">{children}</main>
            <Analytics />
            <ScrollToTopButton />
            <RenderFooter />
          </AuthContextWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
