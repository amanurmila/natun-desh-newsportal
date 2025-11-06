"use client";

import Link from "next/link";
import Marquee from "react-fast-marquee";

export default function Marquee2() {
  return (
    <div className="flex items-center bg-orange-50 dark:bg-black border-y border-orange-300 dark:border-gray-700 shadow-inner">
      <div className="bg-gradient-to-br from-[#025D3A] to-[#D22233] text-white px-4 py-2 text-sm font-semibold">
        নিউজ পাঠানঃ
      </div>

      <div className="flex-1 py-2 overflow-hidden">
        <Marquee
          gradient={false}
          speed={50}
          pauseOnHover
          className="text-sm font-medium text-gray-800 dark:text-gray-200"
        >
          <Link href="/contact" className="mr-4 hover:underline">
            নিউজ পাঠাতে এবং অন্য যেকোনো কারনে, আমাদের সাথে যোগাযোগ করুন।
          </Link>

          {/* <a
            href="https://wa.me/8801625842642"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent underline"
          >
            মোবাঃ +8801625842642
          </a> */}

          <span className="mx-1">| </span>

          <a
            href="mailto:natundesh24@gmail.com"
            className="bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent underline ml-5"
          >
            মেইলঃ natundesh24@gmail.com
          </a>
        </Marquee>
      </div>
    </div>
  );
}
