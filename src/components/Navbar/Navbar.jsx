"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import { ModeToggle } from "./ModeToggle";
import { FaFacebookF, FaYoutube, FaTwitter } from "react-icons/fa";
import { signOut, useSession } from "next-auth/react";
import SearchBar from "./SearchBar";
import {
  DesktopCategoryDropdown,
  MobileCategoryDropdown,
} from "./CategoryDropdown";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  const { data: session, status } = useSession();

  function toBanglaNumber(num) {
    return num.toString().replace(/\d/g, (d) => banglaDigits[d]);
  }

  function formatBanglaTime(date) {
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Dhaka",
    };

    const formatted = new Intl.DateTimeFormat("bn-BD", options).format(date);
    return formatted;
  }

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());

    updateTime(); // Set immediately

    const now = new Date();
    const delay = (60 - now.getSeconds()) * 1000; // time until next minute starts

    const timeout = setTimeout(() => {
      updateTime();
      const interval = setInterval(updateTime, 60000); // every 1 min
      // Save to cleanup
      cleanup.interval = interval;
    }, delay);

    const cleanup = {
      timeout,
      interval: null,
    };

    return () => {
      clearTimeout(cleanup.timeout);
      if (cleanup.interval) clearInterval(cleanup.interval);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dashboardLink =
    session?.user?.role === "admin"
      ? "/dashboard/admin"
      : session?.user
      ? "/dashboard/user"
      : null;

  return (
    <header className="w-full z-50 fixed top-0 left-0">
      {/* Top Date + Logo + Social */}
      {!scrolled && (
        <div className="w-full border-b shadow-sm mt-5 dark:bg-black">
          <div className="w-full px-4 md:px-10 flex md:flex-row flex-col space-y-4 items-center md:justify-between text-sm">
            <span className="text-[14px] font-medium">
              🕒 {formatBanglaTime(currentTime)}
            </span>
            <div className="flex items-center space-x-3 text-[#025D3A]">
              <Link
                href="https://www.facebook.com/Globalkhulna1"
                target="_blank"
                className="hover:text-blue-600 transition"
              >
                <FaFacebookF />
              </Link>
              <Link
                href="https://youtube.com"
                target="_blank"
                className="hover:text-red-600 transition"
              >
                <FaYoutube />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                className="hover:text-sky-500 transition"
              >
                <FaTwitter />
              </Link>
              <ul className="flex items-center justify-end gap-3">
                {status === "authenticated" ? (
                  <>
                    {session?.user?.image && (
                      <li>
                        <Image
                          className="rounded-full"
                          src={session.user.image}
                          width={40}
                          height={40}
                          alt="User"
                        />
                      </li>
                    )}
                    <li
                      className="cursor-pointer px-2 py-1 outline-2 rounded-md hover:bg-gray-200"
                      onClick={() => signOut()}
                    >
                      Logout
                    </li>
                  </>
                ) : (
                  <li className="px-2 py-1 outline-2 rounded-md hover:bg-gray-200">
                    <Link href="/auth/login">Login</Link>
                  </li>
                )}
              </ul>
            </div>
          </div>
          <div className="w-full flex justify-center items-center py-1">
            <Link href="/">
              <Image
                src="/logos/title.png"
                alt="Title Logo"
                width={250}
                height={60}
                className="object-contain"
              />
            </Link>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav
        className={`backdrop-blur-md bg-white/70 dark:bg-black/70 transition-all duration-300 ${
          scrolled ? "py-2 shadow-xl" : "py-4 shadow"
        } px-4 md:px-8 flex items-center justify-between sticky top-0 z-[999] border-b`}
      >
        <Link href="/" className="flex items-center space-x-2 shrink-0">
          <Image
            src="/logos/logo-2.png"
            alt="Logo"
            width={40}
            height={40}
            className="h-10 w-auto object-contain rounded"
          />
          <span className="font-bold text-xl bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent hidden sm:inline-block">
            Natun Desh
          </span>
        </Link>

        <div className="hidden lg:flex flex-1 justify-center mx-4 max-w-2xl">
          <SearchBar className="max-w-xl" />
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-md font-medium">
            Home
          </Link>
          <DesktopCategoryDropdown />
          {/* <Link
            href="/about"
            className="text-md font-medium hover:bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent"
          >
            About Us
          </Link> */}
          <Link href="/contact" className="text-md font-medium">
            Contact
          </Link>
          {dashboardLink && (
            <Link className="text-md font-medium " href={dashboardLink}>
              Dashboard
            </Link>
          )}
          <Link href="/science" className="text-md font-medium">
            Science
          </Link>
          <ModeToggle />
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Menu className="w-6 h-6 text-gray-700 dark:text-white cursor-pointer" />
            </SheetTrigger>
            <SheetContent side="right" className="w-64 sm:w-80">
              <div className="p-4 space-y-4">
                <Link href="/" className="block text-lg font-semibold">
                  Home
                </Link>
                <MobileCategoryDropdown />
                {/* <Link href="/about" className="block text-lg font-semibold">
                  About Us
                </Link> */}
                <Link href="/contact" className="block text-lg font-semibold">
                  Contact
                </Link>
                <ul>
                  {dashboardLink && (
                    <Link
                      className="block text-lg font-semibold"
                      href={dashboardLink}
                    >
                      Dashboard
                    </Link>
                  )}
                </ul>
                <Link href="/science" className="block text-lg font-semibold">
                  Science
                </Link>
                <ModeToggle />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* Mobile Search */}
      <div
        className={`lg:hidden w-full transition-all duration-300 ${
          scrolled ? "shadow-xl backdrop-blur-md py-2" : "shadow py-3"
        } sticky top-[60px] z-[999] px-4 border-b`}
      >
        <SearchBar className="max-w-xl" />
      </div>
    </header>
  );
}
