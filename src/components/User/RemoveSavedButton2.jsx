"use client";

import { useTransition } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function RemoveSavedButton({ newsId }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRemove = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This news will be removed from your saved list.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EC5228",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    });

    if (!result.isConfirmed) return;

    Swal.fire({
      title: "Removing...",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    console.log("Removing newsId:", newsId);

    startTransition(async () => {
      try {
        const res = await fetch("/api/saved-science/delete", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ newsId }),
        });

        let data = {};
        try {
          data = await res.json();
        } catch {
          // ignore if no json returned
        }

        if (res.ok) {
          Swal.fire("Removed!", "News has been removed.", "success");
          router.refresh();
        } else if (res.status === 401) {
          Swal.fire(
            "Unauthorized",
            data.error || "Please log in to perform this action.",
            "warning"
          );
        } else if (res.status === 404) {
          Swal.fire(
            "Not Found",
            data.error || "This saved news item was not found.",
            "info"
          );
        } else {
          Swal.fire("Error", data.error || "Failed to remove news.", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Something went wrong. Please try again.", "error");
      }
    });
  };

  return (
    <button
      onClick={handleRemove}
      disabled={isPending}
      className={`mt-3 text-sm font-medium transition ${
        isPending
          ? "text-gray-400 cursor-not-allowed"
          : "text-red-500 hover:text-red-700"
      }`}
    >
      {isPending ? "Removing..." : "Remove from Saved"}
    </button>
  );
}
