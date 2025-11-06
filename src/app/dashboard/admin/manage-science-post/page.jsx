"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import UpdatePostModal from "@/components/Admin/UpdatePostModal";
import Swal from "sweetalert2";

const POSTS_PER_PAGE = 9;

export default function ManageSciencePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchPosts = async () => {
    setLoading(true);
    const res = await fetch("/api/science");
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626", // red-600
      cancelButtonColor: "#6b7280", // gray-500
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`/api/science/${id}`, { method: "DELETE" });
        const data = await res.json();

        if (data.success) {
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "The post has been deleted.",
            timer: 1500,
            showConfirmButton: false,
          });
          // If deleting last item on last page, go back one page
          const lastPage = Math.ceil((posts.length - 1) / POSTS_PER_PAGE);
          if (currentPage > lastPage) setCurrentPage(lastPage);
          fetchPosts();
        } else {
          throw new Error("Delete failed");
        }
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete the post. Please try again.",
        });
        console.error(err);
      }
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Pagination logic: slice posts for current page
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(POSTS_PER_PAGE)].map((_, i) => (
          <Card key={i} className="p-4 space-y-3">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white">
        🧪 Manage Science Posts
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentPosts.map((post) => (
          <Card
            key={post._id}
            className="p-4 space-y-3 shadow-md relative group"
          >
            <div className="w-full aspect-[16/9] relative rounded-lg overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold line-clamp-1">
                {post.title}
              </h3>
              <Badge className="text-xs">{post.category}</Badge>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
              {post.content}
            </p>

            <div className="flex justify-end gap-2 mt-2">
              <Button
                size="icon"
                variant="green"
                className="cursor-pointer"
                onClick={() => setEditingPost(post)}
              >
                <Pencil size={18} />
              </Button>
              <Button
                size="icon"
                variant="destructive"
                className="cursor-pointer"
                onClick={() => handleDelete(post._id)}
              >
                <Trash2 size={18} />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-6">
          <Button
            variant="outline"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          >
            Prev
          </Button>

          {[...Array(totalPages)].map((_, i) => {
            const pageNum = i + 1;
            const isActive = pageNum === currentPage;
            return (
              <Button
                key={pageNum}
                variant={isActive ? "default" : "outline"}
                onClick={() => setCurrentPage(pageNum)}
                className="min-w-[36px]"
              >
                {pageNum}
              </Button>
            );
          })}

          <Button
            variant="outline"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          >
            Next
          </Button>
        </div>
      )}

      {editingPost && (
        <UpdatePostModal
          isOpen={!!editingPost}
          onClose={() => setEditingPost(null)}
          post={editingPost}
          onSuccess={fetchPosts}
        />
      )}
    </div>
  );
}
