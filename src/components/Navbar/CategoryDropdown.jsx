"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";

export function DesktopCategoryDropdown() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
      })
      .then((data) => {
        setCategories(data.categories || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center text-md font-medium"
      >
        Categories <ChevronDown className="ml-1 w-4 h-4" />
      </button>

      {loading && (
        <p className="absolute top-10 left-0 bg-white dark:bg-black p-3 rounded shadow">
          Loading...
        </p>
      )}
      {error && (
        <p className="absolute top-10 left-0 bg-red-200 text-red-800 p-3 rounded shadow">
          Error: {error}
        </p>
      )}

      {showDropdown && !loading && !error && (
        <div className="absolute top-10 left-0 bg-white dark:bg-black border rounded-lg shadow-lg p-3 space-y-2 w-48 z-50">
          {categories.length === 0 ? (
            <p>No categories found</p>
          ) : (
            categories.map((cat) => (
              <Link
                key={cat}
                href={`/categories/${encodeURIComponent(cat)}`}
                className="block"
              >
                {cat}
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export function MobileCategoryDropdown() {
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
      })
      .then((data) => {
        setCategories(data.categories || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <button
        onClick={() => setMobileDropdown(!mobileDropdown)}
        className="flex items-center justify-between w-full text-lg font-semibold"
      >
        Categories{" "}
        <ChevronRight
          className={`ml-2 transition-transform ${
            mobileDropdown ? "rotate-90" : ""
          }`}
        />
      </button>

      {loading && <p className="ml-4 mt-2">Loading...</p>}
      {error && <p className="ml-4 mt-2 text-red-600">Error: {error}</p>}

      {mobileDropdown && !loading && !error && (
        <div className="ml-4 mt-2 space-y-2">
          {categories.length === 0 ? (
            <p>No categories found</p>
          ) : (
            categories.map((cat) => (
              <Link
                key={cat}
                href={`/categories/${encodeURIComponent(cat)}`}
                className="block"
              >
                {cat}
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
