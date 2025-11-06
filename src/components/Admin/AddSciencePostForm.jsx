"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import Swal from "sweetalert2";
import axios from "axios";
import Image from "next/image";

const image_hosting_key = process.env.NEXT_PUBLIC_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;

export default function AddSciencePostForm() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    image: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      Swal.fire({
        icon: "warning",
        title: "Missing fields",
        text: "Title and content are required.",
      });
      return;
    }

    setLoading(true);

    try {
      let imageUrl = "";

      // Upload image to imgbb if selected
      if (imageFile) {
        const imageForm = new FormData();
        imageForm.append("image", imageFile);

        const uploadRes = await axios.post(image_hosting_api, imageForm);
        imageUrl = uploadRes.data.data.url;
      }

      const res = await fetch("/api/science", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          image: imageUrl,
          author: session?.user?.email || "Anonymous",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Science post added!",
          showConfirmButton: false,
          timer: 1500,
        });
        setFormData({ title: "", content: "", image: "" });
        setImageFile(null);
        setPreview(null);
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: data?.error || "Something went wrong.",
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Network error",
        text: "Failed to connect to the server.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 space-y-4 shadow-lg border border-orange-300 dark:border-gray-700">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            name="title"
            id="title"
            placeholder="Enter post title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        {/* Image Upload */}
        <div>
          <Label htmlFor="imageUpload">Upload Image</Label>
          <Input
            id="imageUpload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {preview && (
            <Image
              src={preview}
              alt="Preview"
              width={600}
              height={350}
              className="mt-3 rounded-lg border shadow"
            />
          )}
        </div>

        {/* Content */}
        <div>
          <Label htmlFor="content">Content</Label>
          <Textarea
            name="content"
            id="content"
            rows={6}
            placeholder="Write your science article here..."
            value={formData.content}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit */}
        <Button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Add Science Post"}
        </Button>
      </form>
    </Card>
  );
}
