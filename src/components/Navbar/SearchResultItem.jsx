"use client";

import { useRouter } from "next/navigation";

export default function SearchResultItem({ news }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/news/${news.slug || news._id}`);
  };

  return (
    <li
      className="p-4 border rounded hover:bg-gray-500 cursor-pointer"
      onClick={handleClick}
    >
      {news.title}
    </li>
  );
}
