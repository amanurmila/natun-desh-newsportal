"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ITEMS_PER_PAGE = 4;

export default function NewsList({ groupedNews }) {
  const [currentPageByCategory, setCurrentPageByCategory] = useState({});

  const handlePageChange = (category, newPage) => {
    setCurrentPageByCategory((prev) => ({
      ...prev,
      [category]: newPage,
    }));
  };

  return (
    <main className="container mx-auto py-10 px-4 space-y-12">
      {Object.entries(groupedNews).map(([category, newsItems]) => {
        const currentPage = currentPageByCategory[category] || 1;
        const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
        const paginatedItems = newsItems.slice(
          startIdx,
          startIdx + ITEMS_PER_PAGE
        );
        const totalPages = Math.ceil(newsItems.length / ITEMS_PER_PAGE);

        return (
          <section key={category} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-6 w-1 bg-gradient-to-br from-[#025D3A] to-[#D22233] rounded-full" />
              <h2 className="text-2xl font-bold tracking-tight text-gray-800 dark:text-white">
                {category}
              </h2>
              <Link
                className="bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent flex items-center justify-center gap-1 font-bold px-2 py-1 rounded-md"
                href={`/category/${encodeURIComponent(category)}`}
              >
                <span>অন্যান্য {category} সংবাদ</span> <ArrowRight />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-5">
              {paginatedItems.map((item) => {
                const createdAtDate = item.createdAt
                  ? new Date(item.createdAt)
                  : null;
                const dateDate = item.date ? new Date(item.date) : null;

                return (
                  <Card
                    key={item._id}
                    className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-800"
                  >
                    <Link href={`/news/${item._id}`}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={600}
                        height={300}
                        className="w-full h-32 md:h-48 object-cover"
                        priority
                        unoptimized
                      />
                      <CardContent className="p-4 space-y-3">
                        <h3 className="text-sm md:text-lg font-semibold text-gray-800 dark:text-white line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-[7px] md:text-sm text-muted-foreground line-clamp-2">
                          {item.shortDesc}
                        </p>
                        <div className="flex justify-between items-center text-[7px] md:text-xs text-gray-500 mt-1">
                          <span>{item.author}</span>
                          <span>
                            {dateDate
                              ? dateDate.toLocaleDateString("bn-BD")
                              : ""}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {item.tags?.map((tag, idx) => (
                            <Badge
                              key={idx}
                              className="text-[8px] md:text-base"
                              variant="outline"
                            >
                              #{tag}
                            </Badge>
                          ))}
                        </div>

                        <Button
                          variant="link"
                          className="bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent px-0 text-[12px] md:text-base"
                        >
                          বিস্তারিত পড়ুন →
                        </Button>
                      </CardContent>
                    </Link>
                  </Card>
                );
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-4">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(category, currentPage - 1)}
                >
                  পূর্ববর্তী
                </Button>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  পৃষ্ঠা {currentPage} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(category, currentPage + 1)}
                >
                  পরবর্তী
                </Button>
              </div>
            )}
          </section>
        );
      })}
    </main>
  );
}
