"use client";

import dynamic from "next/dynamic";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import SocialLogin from "../register/components/SocialLogin";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, Home } from "lucide-react";

const Login = () => {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      const response = await signIn("credentials", {
        email,
        password,
        callbackUrl: "/",
        redirect: false,
      });

      if (response?.ok) {
        router.push("/");
        form.reset();
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Logged in successfully!",
          timer: 1500,
        });
      } else {
        Swal.fire({
          position: "center",
          icon: "error",
          title: "Authentication Failed",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Failed to Login",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  return (
    <div className="w-11/12 max-w-6xl mx-auto mt-[-60%] md:mt-[-12%] my-10">
      <h2 className="text-4xl text-center font-bold mb-6">Login</h2>

      <div className="">
        {/* Login Form */}
        <Card className="w-full bg-transparent shadow-none border-none">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email"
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

              <Button className="w-full bg-orange-700 hover:bg-orange-700 text-white text-lg">
                Login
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
                <Link
                  className="font-bold text-destructive"
                  href="/auth/register"
                >
                  Register
                </Link>
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
