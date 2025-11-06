"use client";

import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaWhatsapp,
  FaTelegramPlane,
  FaFilePdf,
  FaShareAlt,
  FaTimes,
  FaCopy,
  FaBookmark,
  FaRegBookmark,
} from "react-icons/fa";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import Swal from "sweetalert2";
import { useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShareAndSave({ news, newsUrl }) {
  const [isOpen, setIsOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const contentRef = useRef(null);
  const { data: session } = useSession();
  const router = useRouter();

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      newsUrl
    )}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
      newsUrl
    )}&text=${encodeURIComponent(news.title)}`,
    linkedin: `https://www.linkedin.com/shareArticle?url=${encodeURIComponent(
      newsUrl
    )}&title=${encodeURIComponent(news.title)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(
      news.title + " " + newsUrl
    )}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(
      newsUrl
    )}&text=${encodeURIComponent(news.title)}`,
  };

  const openShare = (platform) => {
    window.open(shareUrls[platform], "_blank", "width=600,height=400");
  };

  const saveAsPDF = async () => {
    // Create a hidden iframe
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.top = "-9999px";
    iframe.style.left = "-9999px";
    document.body.appendChild(iframe);

    const doc = iframe.contentDocument || iframe.contentWindow.document;

    // Format times
    const uploadedAt = new Date(news.createdAt).toLocaleString("bn-BD", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const savedAt = new Date().toLocaleString("bn-BD", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    // Inject clean HTML with tuned spacing
    doc.open();
    doc.write(`
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #ffffff;
            color: #000000;
            padding: 16px;
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
          }
          .logo {
            width: 135px;
            height: auto;
            margin: 0 auto 3px auto; 
            margin-bottom: -15px;
          }
          .meta {
            font-size: 8px;
            color: #555;
            margin-bottom: 4px; /* reduced gap below dates */
            display: flex;
            justify-content: space-between;
          }
          h1 {
            font-size: 8px;
            font-weight: bold;
            margin: 0 0 6px 0;
          }
          img.news-image {
           width: 65%;              
           height: auto;          
           max-height: 100%;       
           border-radius: 6px;
           margin: 0 auto 14px auto; 
           display: block;
}
          p {
            font-size: 5px;
            line-height: 1.4;
            white-space: pre-line;
            text-align: justify;
            margin: 0;
          }
        </style>
      </head>
      <body>
        <img src="/logos/title.png" class="logo" alt="Website Logo" />
        <div class="meta">
          <p><b>আপলোড:</b> ${uploadedAt}</p>
          <p><b>PDF সংরক্ষণ:</b> ${savedAt}</p>
        </div>
        <h1>${news.title}</h1>
        <img src="${
          news.image
        }" crossOrigin="anonymous" class="news-image" alt="${news.title}" />
        <p>${news.content.replace(/\n/g, "<br/>")}</p>
      </body>
    </html>
  `);
    doc.close();

    iframe.onload = async () => {
      const iframeBody = iframe.contentDocument.body;

      try {
        const canvas = await html2canvas(iframeBody, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });

        const imgData = canvas.toDataURL("image/png");

        // Multi-page PDF setup
        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = pdfWidth;
        const imgHeight = (canvas.height * pdfWidth) / canvas.width;

        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
          position -= pageHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }

        pdf.save(`${news.title.replace(/\s+/g, "_")}.pdf`);

        Swal.fire({
          icon: "success",
          title: "PDF Saved",
          text: "সংবাদটি সফলভাবে PDF হিসেবে সংরক্ষণ করা হয়েছে।",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        console.error("PDF export failed:", error);
        Swal.fire({
          icon: "error",
          title: "ত্রুটি!",
          text: "PDF সংরক্ষণে সমস্যা হয়েছে।",
        });
      } finally {
        document.body.removeChild(iframe);
      }
    };
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(newsUrl);
      Swal.fire({
        icon: "success",
        title: "লিংক কপি হয়েছে!",
        text: "আপনার ক্লিপবোর্ডে লিংক সংরক্ষণ হয়েছে।",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch {
      Swal.fire({
        icon: "error",
        title: "ত্রুটি!",
        text: "লিংক কপি করা যায়নি।",
      });
    }
  };

  const handleSave = async () => {
    if (!session?.user?.id) {
      router.push("/auth/login");
      return;
    }

    try {
      const res = await fetch("/api/save-news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: session.user.id,
          newsId: news._id,
        }),
      });

      const result = await res.json();

      if (res.ok) {
        setSaved(true);
        Swal.fire({
          icon: "success",
          title: "সংরক্ষণ সফল!",
          text: "সংবাদটি আপনার প্রোফাইলে সংরক্ষিত হয়েছে।",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        throw new Error(result?.error || "Unknown error");
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "সংরক্ষণ ব্যর্থ!",
        text: "পুনরায় চেষ্টা করুন।",
      });
    }
  };

  return (
    <>
      <div className="flex gap-2">
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Share news"
          className="p-2 rounded bg-gradient-to-br from-[#025D3A] to-[#D22233] text-white hover:bg-orange-700 transition"
        >
          <FaShareAlt size={18} />
        </button>

        <button
          onClick={saveAsPDF}
          aria-label="Save as PDF"
          className="p-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
        >
          <FaFilePdf size={18} />
        </button>

        <button
          onClick={handleCopy}
          aria-label="Copy Link"
          className="p-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          <FaCopy size={18} />
        </button>

        <button
          onClick={handleSave}
          aria-label="Save to Profile"
          className="p-2 rounded bg-gradient-to-br from-[#025D3A] to-[#D22233] text-white hover:bg-gradient-to-br from-[#025D3A] to-[#D22233] transition"
        >
          {saved ? <FaBookmark size={18} /> : <FaRegBookmark size={18} />}
        </button>
        <Link href={`/print/${news._id}`}>
          <Button variant="outline">🖨 Print Preview</Button>
        </Link>
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 rounded-lg p-6 w-[320px] max-w-full mx-4 shadow-lg"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                শেয়ার করুন
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:text-gray-900 dark:hover:text-white"
              >
                <FaTimes size={20} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              {Object.entries(shareUrls).map(([platform, url]) => (
                <button
                  key={platform}
                  onClick={() => openShare(platform)}
                  className={`flex flex-col items-center gap-1 p-3 rounded text-white transition ${
                    platform === "facebook"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : platform === "twitter"
                      ? "bg-sky-400 hover:bg-sky-500"
                      : platform === "linkedin"
                      ? "bg-blue-700 hover:bg-blue-800"
                      : platform === "whatsapp"
                      ? "bg-gradient-to-br from-[#025D3A] to-[#D22233] hover:bg-gradient-to-br from-[#025D3A] to-[#D22233]"
                      : "bg-blue-400 hover:bg-blue-500"
                  }`}
                >
                  {
                    {
                      facebook: <FaFacebookF size={20} />,
                      twitter: <FaTwitter size={20} />,
                      linkedin: <FaLinkedinIn size={20} />,
                      whatsapp: <FaWhatsapp size={20} />,
                      telegram: <FaTelegramPlane size={20} />,
                    }[platform]
                  }
                  <span className="text-xs capitalize">{platform}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Clean hidden content for PDF (no Tailwind, no dark mode) */}
      <div ref={contentRef} style={{ display: "none" }}>
        <div
          style={{
            padding: "20px",
            backgroundColor: "#ffffff",
            color: "#000000",
            fontFamily: "Arial, sans-serif",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              marginBottom: "10px",
            }}
          >
            {news.title}
          </h1>
          <img
            crossOrigin="anonymous"
            src={news.image}
            alt={news.title}
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "6px",
              marginBottom: "10px",
            }}
          />
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.6",
              whiteSpace: "pre-line",
            }}
          >
            {news.content}
          </p>
        </div>
      </div>
    </>
  );
}
