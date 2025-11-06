"use client";

import { registerUser } from "@/app/actions/auth/registerUser";
import React, { useState } from "react";
import SocialLogin from "./components/SocialLogin";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { Eye, EyeOff, Home } from "lucide-react";

const Register = () => {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    const result = await registerUser({ name, email, password });

    if (result.success) {
      form.reset();
      Swal.fire("Success", "Registered successfully!", "success");
      router.push("/auth/login");
    } else {
      Swal.fire(
        "Error",
        "Registration failed. User may already exist.",
        "error"
      );
    }
  };

  return (
    <div className="w-11/12 max-w-6xl mx-auto mt-[-60%] md:mt-[-12%] my-10">
      <h2 className="text-4xl text-center font-bold mb-10">Register</h2>
      <div className="">
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your Name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={passwordVisible ? "text" : "password"}
                  placeholder="********"
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                >
                  {passwordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-orange-700 hover:bg-orange-700 text-white text-lg"
            >
              Register
            </Button>
          </form>
          <div className="my-6 flex justify-center items-center gap-6">
            <SocialLogin />
            <Link href="/">
              <Home />
            </Link>
          </div>
          <div className="text-center">
            <h3>
              Don't have an account?{" "}
              <Link className="font-bold text-destructive" href="/auth/login">
                Login
              </Link>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
