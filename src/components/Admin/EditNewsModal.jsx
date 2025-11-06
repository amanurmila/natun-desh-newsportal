"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import axios from "axios";
import Swal from "sweetalert2";

const categoryOptions = [
  "জাতীয়",
  "রাজনীতি",
  "আন্তর্জাতিক",
  "খেলাধুলা",
  "প্রযুক্তি",
  "বিনোদন",
  "স্বাস্থ্য",
  "শিক্ষাঙ্গন",
];

const image_hosting_key = process.env.NEXT_PUBLIC_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;

export default function EditNewsModal({ news, open, onClose, onUpdate }) {
  const [form, setForm] = useState({
    title: "",
    shortDesc: "",
    content: "",
    author: "",
    tags: "",
    category: "",
    featured: false,
    date: "",
    image: "",
    updatedAt: new Date().toISOString(),
  });
  const [preview, setPreview] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (news && open) {
      setForm({
        ...news,
        tags: Array.isArray(news.tags) ? news.tags.join(", ") : "",
        updatedAt: new Date().toISOString(),
      });
      setPreview(news.image || "");
      setImage(null);
      setLoading(false);
    }
  }, [news, open]);

  if (!news) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = form.image;

      if (image) {
        const formData = new FormData();
        formData.append("image", image);
        const uploadRes = await axios.post(image_hosting_api, formData);
        imageUrl = uploadRes.data.data.url;
      }

      const updatedNews = {
        ...form,
        tags: form.tags.split(",").map((tag) => tag.trim()),
        image: imageUrl,
        updatedAt: new Date().toISOString(),
      };

      const res = await axios.patch(
        `${process.env.NEXT_PUBLIC_WEBSITE_URL}/api/news/${news._id}`,
        updatedNews
      );

      if (res.data?.success) {
        Swal.fire({
          icon: "success",
          title: "Updated!",
          text: "News updated successfully.",
        });
        onUpdate({ ...updatedNews, _id: news._id }); // Update UI by passing updated item back
      } else {
        throw new Error(res.data?.error || "Failed to update.");
      }
    } catch (err) {
      console.error(err.response?.data || err.message || err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update news.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        className="max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 rounded-xl shadow-lg bg-white dark:bg-gray-900"
        style={{ scrollbarWidth: "thin" }}
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold mb-4">
            📝 Edit News
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label>Title</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="mt-1"
              placeholder="Enter news title"
            />
          </div>

          <div>
            <Label>Short Description</Label>
            <Textarea
              value={form.shortDesc}
              onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
              required
              className="mt-1"
              placeholder="Brief summary"
              rows={3}
            />
          </div>

          <div>
            <Label>Full Content</Label>
            <Textarea
              rows={6}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
              className="mt-1"
              placeholder="Write full news content here"
            />
          </div>

          <div>
            <Label>Author</Label>
            <Input
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              required
              className="mt-1"
              placeholder="Reporter name"
            />
          </div>

          <div>
            <Label>Tags (comma separated)</Label>
            <Input
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              className="mt-1"
              placeholder="e.g. breaking, election"
            />
          </div>

          <div>
            <Label>Category</Label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1 w-full border rounded-md p-2 dark:bg-gray-800"
              required
            >
              <option value="">Select category</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <Checkbox
              id="featured"
              checked={form.featured}
              onCheckedChange={(checked) =>
                setForm({ ...form, featured: !!checked })
              }
            />
            <Label htmlFor="featured" className="select-none">
              Featured
            </Label>
          </div>

          <div>
            <Label>Publish Date</Label>
            <Input
              type="date"
              value={form.date ? form.date.split("T")[0] : ""}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="mt-1"
            />
          </div>

          <div>
            <Label>Update Image</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="mt-1"
            />
            {preview && (
              <div className="mt-3 w-full max-h-64 relative rounded-lg border shadow-md overflow-hidden">
                <Image
                  src={preview}
                  alt="Preview"
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="(max-width: 768px) 100vw, 600px"
                />
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full text-lg py-3 mt-4"
          >
            {loading ? "Updating..." : "✅ Update News"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
