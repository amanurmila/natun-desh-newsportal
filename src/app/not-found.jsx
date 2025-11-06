// app/not-found.js
"use client";

import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="-mt-80 md:-mt-64">
      <main
        className="min-h-screen flex flex-col items-center justify-center px-6"
        data-not-found-page="true"
      >
        <FaExclamationTriangle className="text-9xl mb-8 animate-pulse" />
        <h1 className="text-6xl font-extrabold mb-4 drop-shadow-lg">404</h1>
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 drop-shadow-md">
          Oops! Page Not Found
        </h2>
        <p className="max-w-xl text-center text-lg md:text-xl mb-10 drop-shadow-sm">
          The page you're looking for doesn’t exist or has been moved. Please
          check the URL or return to the homepage.
        </p>
        <Link
          href="/"
          className="inline-block bg-white bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-gradient-to-br from-[#025D3A] to-[#D22233] hover:text-white transition"
        >
          Go to Homepage
        </Link>
      </main>
    </section>
  );
}
