"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const timeoutRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${query}`);
        const data = await res.json();
        setSuggestions(data);
      } catch (error) {
        console.error("Search error:", error);
      }
    }, 300);
  }, [query]);

  const handleSearch = () => {
    if (!query.trim()) {
      alert("Please enter some text to search.");
      return;
    }
    router.push(`/search?q=${query}`);
    setSuggestions([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <div className="relative w-full max-w-md">
      <form onSubmit={handleSubmit} className="relative">
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search news..."
          className="w-full pr-10" // padding right for the icon
        />
        <FaSearch
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-orange-500"
          onClick={handleSearch}
        />
      </form>

      {suggestions.length > 0 && (
        <Card className="absolute z-50 mt-2 w-full border border-gray-200 shadow-lg max-h-64 overflow-y-auto">
          {suggestions.map((item) => (
            <div
              key={item.slug || item._id}
              className="p-2 hover:bg-gradient-to-br from-[#025D3A] to-[#D22233] hover:text-white cursor-pointer"
              onClick={() => {
                router.push(`/news/${item.slug || item._id}`);
                setSuggestions([]);
              }}
            >
              {item.title}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
