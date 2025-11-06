"use client";

import Marquee from "react-fast-marquee";
import { FaStar } from "react-icons/fa6";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function MarqueeBar() {
  const [newsItems, setNewsItems] = useState([]);

  useEffect(() => {
    const fetchFeaturedNews = async () => {
      try {
        const res = await fetch("/api/featured-news");
        const data = await res.json();
        setNewsItems(data);
      } catch (err) {
        console.error("Failed to fetch featured news:", err);
      }
    };

    fetchFeaturedNews();
  }, []);

  const trimTitle = (title, wordLimit = 5) => {
    const words = title.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : title;
  };

  return (
    <div className="flex items-center bg-orange-50 dark:bg-black border-y border-orange-300 dark:border-gray-700 shadow-inner">
      {/* Left label */}
      <div className="bg-gradient-to-br from-[#025D3A] to-[#D22233] text-white px-4 py-2 text-sm font-semibold">
        শিরোনামঃ
      </div>

      {/* Marquee section */}
      <div className="flex-1 py-2 overflow-hidden">
        <Marquee
          gradient={false}
          speed={50}
          pauseOnHover
          className="text-sm font-medium text-gray-800 dark:text-gray-200"
        >
          {newsItems.map((item) => (
            <Link
              href={`/news/${item._id}`}
              key={item._id}
              className="flex items-center mx-4 hover:underline"
            >
              <FaStar className="text-orange-500 mx-2 animate-pulse" />
              {trimTitle(item.title)}
            </Link>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
