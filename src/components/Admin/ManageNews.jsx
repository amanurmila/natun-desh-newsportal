"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import EditNewsModal from "./EditNewsModal";

export default function ManageNews({ news: initialNews, categories }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [editingNews, setEditingNews] = useState(null);
  const [news, setNews] = useState(initialNews);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_WEBSITE_URL}/api/news/${id}`,
          {
            method: "DELETE",
          }
        );
        const data = await res.json();
        if (res.ok) {
          Swal.fire("Deleted!", "News has been deleted.", "success");
          setNews((prevNews) => prevNews.filter((item) => item._id !== id));
          if (editingNews?._id === id) {
            setEditingNews(null);
          }
        } else {
          Swal.fire("Error", data.error || "Failed to delete", "error");
        }
      } catch (err) {
        Swal.fire("Error", "Something went wrong", "error");
      }
    }
  };

  const filteredNews =
    selectedCategory === "All"
      ? news
      : news.filter((n) => n.category === selectedCategory);

  const handleUpdateNews = (updatedItem) => {
    setNews((prevNews) =>
      prevNews.map((item) =>
        item._id === updatedItem._id ? updatedItem : item
      )
    );
    setEditingNews(null);
  };

  return (
    <>
      <Tabs
        defaultValue="All"
        value={selectedCategory}
        onValueChange={setSelectedCategory}
        className="w-full"
      >
        <TabsList className="flex flex-wrap justify-center gap-2 mb-6">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category} className="capitalize">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNews.length ? (
              filteredNews.map((item) => (
                <div
                  key={item._id}
                  className="border p-4 rounded-lg shadow-md bg-white dark:bg-gray-900"
                >
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {item.category}
                  </p>
                  <p className="text-gray-700 dark:text-gray-400 line-clamp-3">
                    {item.shortDesc}
                  </p>

                  <div className="flex justify-between mt-4">
                    <Button onClick={() => setEditingNews(item)}>Edit</Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p>No news found in this category.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {editingNews && (
        <EditNewsModal
          news={editingNews}
          open={Boolean(editingNews)}
          onClose={() => setEditingNews(null)}
          onUpdate={handleUpdateNews}
        />
      )}
    </>
  );
}
