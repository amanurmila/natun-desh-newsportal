"use client";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";

export default function RenderNavbar() {
  const pathname = usePathname();
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    // Check if we're on the not-found page
    const notFoundEl = document.querySelector('[data-not-found-page="true"]');
    setIsNotFound(!!notFoundEl);
  }, [pathname]);

  const hideNavbar =
    pathname.startsWith("/auth/login") ||
    pathname.startsWith("/auth/register") ||
    isNotFound;

  return <>{!hideNavbar && <Navbar />}</>;
}
