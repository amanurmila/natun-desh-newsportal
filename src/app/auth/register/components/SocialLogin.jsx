"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FaGoogle } from "react-icons/fa";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";

const SocialLogin = () => {
  const router = useRouter();
  const session = useSession();

  const handleSocialLogin = async (providerName) => {
    signIn(providerName);
  };

  useEffect(() => {
    if (session?.status === "authenticated") {
      router.push("/");
      Swal.fire({
        position: "center",
        icon: "success",
        title: "Logged in successfully!",
        timer: 1500,
      });
    }
  }, [session?.status]);

  return (
    <div className="text-center hover:bg-orange-700 rounded-md flex flex-col md:flex-row items-center justify-center gap-4">
      <Button
        variant="outline"
        onClick={() => handleSocialLogin("google")}
        className="flex items-center gap-2"
      >
        <FaGoogle className="text-xl" />
        Login with Google
      </Button>
    </div>
  );
};

export default SocialLogin;
