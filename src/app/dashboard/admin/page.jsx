"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "axios";
import Image from "next/image";
import Swal from "sweetalert2";

const categoryOptions = [
  "সর্বশেষ",
  "জাতীয়",
  "রাজনীতি",
  "আন্তর্জাতিক",
  "খেলাধুলা",
  "প্রযুক্তি",
  "বিনোদন",
  "স্বাস্থ্য",
  "শিক্ষাঙ্গন",
  "লাইফস্টাইল",
  "ধর্ম",
  "আবহাওয়া",
];

const image_hosting_key = process.env.NEXT_PUBLIC_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;

export default function AddNewsPage() {
  const [form, setForm] = useState({
    title: "",
    shortDesc: "",
    content: "",
    author: "",
    tags: "",
    category: "",
    featured: false,
    date: new Date().toISOString().split("T")[0],
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setForm({
      title: "",
      shortDesc: "",
      content: "",
      author: "",
      tags: "",
      category: "",
      featured: false,
      date: new Date().toISOString().split("T")[0],
    });
    setImage(null);
    setPreview(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", image);

      const uploadRes = await axios.post(image_hosting_api, formData);
      const imageUrl = uploadRes.data.data.url;

      const newsRes = await axios.post(`${process.env.NEXT_PUBLIC_WEBSITE_URL}/api/news`, {
        ...form,
        tags: form.tags.split(",").map((tag) => tag.trim()),
        image: imageUrl,
      });

      if (newsRes.data?.success) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "News added successfully.",
        });
        resetForm();
      } else {
        throw new Error(newsRes.data?.error || "Failed to save news.");
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to add news. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" w-full mx-auto p-4 md:p-6 lg:p-10 space-y-6">
      <h1 className="text-3xl font-bold text-center text-primary">
        🗞️ Add News Article
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl border"
      >
        {/* Title */}
        <div>
          <Label>Title</Label>
          <Input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Enter news headline"
            required
          />
        </div>

        {/* Short Description */}
        <div>
          <Label>Short Description</Label>
          <Textarea
            value={form.shortDesc}
            onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
            placeholder="Brief summary for homepage or listing"
            required
          />
        </div>

        {/* Full Content */}
        <div>
          <Label>Full Content</Label>
          <Textarea
            rows={8}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Write full news content here..."
            required
          />
        </div>

        {/* Author */}
        <div>
          <Label>Author</Label>
          <Input
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            placeholder="Reporter name"
            required
          />
        </div>

        {/* Tags */}
        <div>
          <Label>Tags</Label>
          <Input
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            placeholder="e.g. breaking, election, world"
          />
        </div>

        {/* Category */}
        <div>
          <Label>Category</Label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full border rounded-md p-2 dark:bg-gray-800"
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

        {/* Featured + Date */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center gap-2">
            <Checkbox
              id="featured"
              checked={form.featured}
              onCheckedChange={(checked) =>
                setForm({ ...form, featured: !!checked })
              }
            />
            <Label htmlFor="featured">Mark as Featured</Label>
          </div>

          <div className="flex-1">
            <Label>Publish Date</Label>
            <Input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <Label>Upload Image</Label>
          <Input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
          {preview && (
            <Image
              src={preview}
              alt="Preview"
              width={600}
              height={350}
              className="mt-3 rounded-lg border shadow-md"
            />
          )}
        </div>

        {/* Submit */}
        <Button type="submit" disabled={loading} className="w-full text-lg">
          {loading ? "Submitting..." : "📤 Submit News"}
        </Button>
      </form>
    </div>
  );
}
