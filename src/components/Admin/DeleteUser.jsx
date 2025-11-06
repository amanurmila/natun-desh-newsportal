"use client";

import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { FaTrash } from "react-icons/fa";

export default function DeleteUser({ userId }) {
  const router = useRouter();

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`/api/users/${userId}`, {
          method: "DELETE",
        });
        const data = await res.json();

        if (res.ok) {
          Swal.fire("Deleted!", "User has been deleted.", "success");
          router.refresh(); // Refresh the server component data
        } else {
          Swal.fire("Error", data.error || "Failed to delete", "error");
        }
      } catch (err) {
        Swal.fire("Error", "Something went wrong", "error");
      }
    }
  };

  return (
    <FaTrash
      onClick={handleDelete}
      className="w-5 h-5 hover:text-red-600 cursor-pointer transition"
    />
  );
}
