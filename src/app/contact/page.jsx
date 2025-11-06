"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, User, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");

      setStatus({ type: "success", message: "✅ Message sent successfully!" });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", message: "❌ Something went wrong!" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="py-16 px-4 ">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold ">Get in Touch</h2>
          <p className="text-gray-600 mt-2">
            Have questions or ideas? I’d love to hear from you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="backdrop-blur-sm rounded-3xl shadow-lg p-8 space-y-6 border border-gray-100"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">
              Your Name
            </label>
            <div className="relative">
              <User
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <Input
                className="pl-10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="John Doe"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <Input
                type="email"
                className="pl-10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">
              Your Message
            </label>
            <div className="relative">
              <MessageSquare
                className="absolute left-3 top-4 text-gray-400"
                size={18}
              />
              <Textarea
                className="pl-10 pt-3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                placeholder="Write your message here..."
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-orange-500 to-purple-600 hover:from-orange-600 hover:to-purple-700 text-white shadow-md px-6 py-2 rounded-full"
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
            {status && (
              <p
                className={`text-sm ${
                  status.type === "success"
                    ? "bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent"
                    : "text-red-600"
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
