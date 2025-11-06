"use client";

import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import Image from "next/image";
import logo from "../../../public/logos/title.png";
import { Oswald } from "next/font/google";

const oswald = Oswald({
  weight: "400",
  subsets: ["latin"],
});

export default function Footer() {
  return (
    <footer className="pt-12">
      {/* Top Section */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 items-start">
        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold">📰 Natun Desh</h2>
          <p className="mt-4 text-sm font-semibold leading-6">
            Your trusted source for the latest headlines, in-depth articles, and
            breaking news from around the globe — 24/7.
          </p>
          <div className="flex space-x-4 mt-6">
            <a
              href="#"
              className="p-2 rounded-full hover:bg-[#EC5228] transition"
            >
              <Link
                href="https://www.facebook.com/Globalkhulna1"
                target="_blank"
              >
                <FaFacebookF size={16} />
              </Link>
            </a>
            <a
              href="#"
              className="p-2  rounded-full hover:bg-[#EC5228] transition"
            >
              <FaTwitter size={16} />
            </a>
            <a
              href="#"
              className="p-2  rounded-full hover:bg-[#EC5228] transition"
            >
              <FaInstagram size={16} />
            </a>
            <a
              href="#"
              className="p-2  rounded-full hover:bg-[#EC5228] transition"
            >
              <FaYoutube size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-[#EC5228]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#EC5228]">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#EC5228]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/science" className="hover:text-[#EC5228]">
                Science
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          {/* <p className="text-sm ">Upazila Sadar, Digholia, Khulna.</p> */}
          <p className="text-sm0 mt-2">Email: natundesh24@gmail.com</p>
          {/* <p className="text-sm mt-2">Phone: +8801625842642</p> */}
        </div>

        {/* Logo on Right Side */}
        <div className="flex justify-center md:justify-end items-start">
          <Link href="/" className="group">
            <Image
              src={logo}
              alt="Natun Desh Logo"
              width={250}
              height={60}
              className="transition-transform duration-300 group-hover:scale-110 drop-shadow-lg"
            />
          </Link>
        </div>
      </div>

      <Separator className="my-6 bg-gray-700" />

      {/* Bottom Bar */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs pb-6">
        <p>© {new Date().getFullYear()} Natun Desh. All Rights Reserved.</p>
        <p className="mt-2 md:mt-0">
          প্রযুক্তি সহযোগিতায় :
          <span className={oswald.className}> Molla IT Park</span>
        </p>
      </div>
    </footer>
  );
}
