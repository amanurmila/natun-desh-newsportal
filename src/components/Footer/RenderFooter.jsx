"use client";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Footer from "./Footer";

export default function RenderFooter() {
  const pathname = usePathname();
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    // Detect 404 page
    const notFoundEl = document.querySelector('[data-not-found-page="true"]');
    setIsNotFound(!!notFoundEl);
  }, [pathname]);

  // Hide footer on login, register, or 404
  const hideFooter =
    pathname.startsWith("/auth/login") ||
    pathname.startsWith("/auth/register") ||
    isNotFound;

  return <>{!hideFooter && <Footer />}</>;
}
