"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import domtoimage from "dom-to-image-more";
import dayjs from "dayjs";

export default function PrintPreviewClient({ news }) {
  const contentRef = useRef();
  const [imgLoaded, setImgLoaded] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadImage = async () => {
    try {
      if (!contentRef.current) return;

      const node = contentRef.current;
      const scale = 2; // higher resolution

      // Get full size of the content
      const rect = node.getBoundingClientRect();

      const blob = await domtoimage.toBlob(node, {
        width: rect.width * scale,
        height: rect.height * scale,
        style: {
          transform: "scale(" + scale + ")",
          transformOrigin: "top left",
          width: rect.width + "px",
          height: rect.height + "px",
        },
      });

      const link = document.createElement("a");
      link.download = `${news.title}.png`;
      link.href = URL.createObjectURL(blob);
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Sorry, failed to download image.");
    }
  };

  const printDate = dayjs().format("MMMM D, YYYY h:mm A");

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg p-4 space-y-4 print:p-0 print:space-y-0">
      {/* Buttons (hidden on print) */}
      <div className="flex justify-end gap-4 print:hidden">
        <Button onClick={handlePrint}>🖨 Print</Button>
        <Button
          variant="secondary"
          onClick={handleDownloadImage}
          disabled={!imgLoaded}
        >
          📥 {imgLoaded ? "Download" : "Loading..."}
        </Button>
      </div>

      {/* Preview / Print Content */}
      <div
        ref={contentRef}
        className="print-container border-2 border-green-800 p-2 bg-white text-black"
      >
        {/* Header: Logo */}
        <div className="flex  flex-col mb-5 items-center text-center">
          <img
            src="/logos/title.png"
            alt="Website Logo"
            width={240}
            height={45}
            className="object-contain -mb-4"
            onLoad={() => setImgLoaded(true)}
          />
        </div>
        {/* Website URL */}
        <div className="w-full text-center mb-1 mt-[-10px]">
          <h3 className="text-[10px] md:text-base font-medium break-all text-gray-800">
            natundesh24@gmail.com
          </h3>
        </div>

        {/* Dates Bar */}
        <div className="flex bg-gradient-to-br from-[#025D3A] to-[#D22233] text-white py-[3px] justify-center gap-4 text-[5px] md:text-xs font-medium mb-1">
          <div>
            🗓 Print Date: <strong>{printDate}</strong>
          </div>
          <div className="border-l border-gray-400 pl-2">
            📰 News Date:{" "}
            <strong>{dayjs(news.date).format("MMMM D, YYYY")}</strong>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-extrabold text-[9px] md:text-2xl leading-tight my-2 text-center">
          {news.title}
        </h1>

        {/* Content wrapper */}
        <div className="print-wrapper">
          <img src={news.image} alt={news.title} className="print-image" />
          <div className="print-content text-center">
            <span className="text-[7px] md:text-[16px] font-bold italic">
              ✍️{news.author}
            </span>{" "}
            : <span>{news.content}</span>
          </div>
        </div>
        <div className="mx-auto mt-1 px-1 py-1 bg-gradient-to-br from-[#025D3A] to-[#D22233] text-white flex flex-col md:flex-row items-center justify-center text-[7px] md:text-xl text-xs space-y-2 md:space-y-0 md:space-x-4">
          <p>© {new Date().getFullYear()} Natun Desh. All Rights Reserved.</p>
        </div>
      </div>

      {/* Styles */}
      <style jsx global>{`
        /* Common styles for preview and print */
        .print-wrapper {
          display: flex;
          flex-direction: column;
        }

        .print-image {
          width: 100%;
          height: auto;
          max-height: 200px; /* smaller image by default */
          object-fit: cover;
          margin-bottom: 12px;
        }

        .print-content {
          column-count: 2;
          column-gap: 10px;
          text-align: justify;
          font-size: 11pt;
          line-height: 1.5;
          hyphens: auto;
        }

        /* Small screen adjustments */
        @media screen and (max-width: 768px) {
          .print-image {
            max-height: 140px; /* even smaller on small devices */
          }

          .print-content {
            font-size: 5pt; /* smaller font */
            line-height: 1.2;
          }
        }

        /* Print-specific adjustments */
        @media print {
          @page {
            size: A4 portrait;
            margin: 12mm;
          }

          body * {
            visibility: hidden;
          }
          .print-container,
          .print-container * {
            visibility: visible;
          }
          .print-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            padding: 0;
          }

          .print-wrapper {
            height: 100%;
            overflow: hidden;
          }

          .print-image {
            height: 25%;
            page-break-inside: avoid;
          }

          .print-content {
            height: 70%;
          }
        }
      `}</style>
    </div>
  );
}
