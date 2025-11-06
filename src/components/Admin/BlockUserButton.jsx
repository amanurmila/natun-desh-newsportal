"use client";

import { FaBan, FaCheckCircle } from "react-icons/fa";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function BlockUserButton({ userId, isBlocked }) {
  const router = useRouter();

  const handleToggleBlock = async () => {
    const result = await Swal.fire({
      title: isBlocked ? "Unblock this user?" : "Block this user?",
      text: isBlocked
        ? "They will be able to use the website again."
        : "They will be restricted from using the site.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: isBlocked ? "Unblock" : "Block",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`/api/users/${userId}/block`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blocked: !isBlocked }), // toggling blocked state here
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire("Success!", data.message, "success");
        router.refresh();
      } else {
        Swal.fire("Error", data.error || "Failed to update", "error");
      }
    } catch (err) {
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  return (
    <span
      onClick={handleToggleBlock}
      className={`cursor-pointer transition text-lg ${
        isBlocked
          ? "bg-gradient-to-r from-[#025D3A] to-[#D22233] bg-clip-text text-transparent"
          : "text-red-600"
      }`}
      title={isBlocked ? "Unblock user" : "Block user"}
    >
      {isBlocked ? <FaCheckCircle /> : <FaBan />}
    </span>
  );
}
