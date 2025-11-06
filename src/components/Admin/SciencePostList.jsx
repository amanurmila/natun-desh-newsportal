"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input"; // shadcn input
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"; // shadcn pagination

export default function SciencePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const fetchPosts = async (query = "") => {
    setLoading(true);
    try {
      const res = await fetch(`/api/science${query ? `?q=${query}` : ""}`);
      const data = await res.json();
      setPosts(data);
      setCurrentPage(1); // reset to page 1 on new search
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔎 fetch again when search changes (with debounce)
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchPosts(search);
    }, 400); // debounce 400ms
    return () => clearTimeout(delay);
  }, [search]);

  // Pagination logic
  const totalPages = Math.ceil(posts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = posts.slice(startIndex, startIndex + postsPerPage);

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <Input
        type="text"
        placeholder="Search science posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-md"
      />

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-4 space-y-3">
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </Card>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="text-center text-gray-500">No science posts found.</p>
      ) : (
        <>
          {/* Posts Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {currentPosts.map((post) => (
              <Link href={`/science/${post._id}`} key={post._id}>
                <Card className="p-4 space-y-3 hover:shadow-lg transition">
                  {/* Thumbnail */}
                  <div className="w-full aspect-[16/9] relative rounded-lg overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Limited Title */}
                  <h3 className="text-lg font-semibold line-clamp-1">
                    {post.title}
                  </h3>

                  {/* Limited Description */}
                  <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-3">
                    {post.content}
                  </p>
                </Card>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination className="mt-6">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    aria-disabled={currentPage === 1}
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink
                      isActive={currentPage === i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    aria-disabled={currentPage === totalPages}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      )}
    </div>
  );
}
