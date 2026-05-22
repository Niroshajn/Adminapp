import { useState } from "react";

import { Eye, EyeOff } from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import apiClient from "./components/lib/api";

export default function AdminLoginPage() {

  const [showPassword, setShowPassword] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const navigate = useNavigate();

  const handleLogin = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response =
        await apiClient.post(
          "/platform/auth/login",
          {
            email,
            password,
          }
        );

      const data =
        response.data;

      console.log(
        "LOGIN RESPONSE:",
        data
      );

      // TOKEN
      const token =
        data.token;

      // USER
      const user =
        data.user;

      // ROLES
      const roles =
        user?.roles || [];

      // CHECK ROLES
      const isSuperAdmin =
        roles.some(
          (role: any) =>
            role.name ===
            "platform_super_admin"
        );

      const isSupport =
        roles.some(
          (role: any) =>
            role.name ===
            "support"
        );

      // STORE TOKEN
      if (token) {

        localStorage.setItem(
          "token",
          token
        );
      }

      // STORE USER
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // STORE ROLES
      localStorage.setItem(
        "roles",
        JSON.stringify(roles)
      );

      // STORE PERMISSIONS
      localStorage.setItem(
        "permissions",
        JSON.stringify(
          user.permissions || []
        )
      );

      console.log(
        "Roles:",
        roles
      );

      // REDIRECT
      if (
        isSuperAdmin ||
        isSupport
      ) {

        navigate("/dashboard");

      } else {

        alert(
          "Access denied"
        );
      }

    } catch (error: any) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-black flex items-center justify-center px-4">

      <div className="relative w-full max-w-2xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-xl p-8 shadow-xl">

        {/* TOP TAG */}
        <div className="absolute top-0 right-0 bg-black dark:bg-white px-4 py-1 rounded-sm">

          <span className="text-white dark:text-black text-lg font-medium">
            ADMIN LOGIN
          </span>

        </div>

        {/* LOGO */}
        <div className="flex items-center gap-3 mb-10">

          <div className="flex items-center justify-center border border-blue-400 w-8 h-10 bg-gray-100 dark:bg-black">

            <span className="text-black dark:text-white text-2xl font-light">
              #
            </span>

          </div>

          <h1 className="text-4xl font-bold text-black dark:text-white">
            LIVETAG
          </h1>

        </div>

        {/* FORM */}
        <form
          className="space-y-8"
          onSubmit={handleLogin}
        >

          {/* EMAIL */}
          <div>

            <label className="block text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
              Email Address
            </label>

            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="text-lg w-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
            />

          </div>

          {/* PASSWORD */}
          <div>

            <label className="block text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                required
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="text-lg w-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white pr-12"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400"
              >

                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}

              </button>
            </div>
          </div>

          {/* OPTIONS */}
          <div className="flex items-center justify-between text-lg">
            <label className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <input
                type="checkbox"
                className="accent-black dark:accent-white"
              />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              className="text-black dark:text-white hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black dark:bg-white text-white text-xl dark:text-black py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {loading
              ? "Signing In..."
              : "Sign In"}

          </button>
        </form>
        {/* FOOTER */}
        <div className="mt-8 text-center text-md text-gray-500 dark:text-gray-400">
          <Link
            to="/register"
            className="text-black dark:text-white hover:underline"
          >
            Organization Register
          </Link>
        </div>
        <div className="mt-8 text-center text-md text-gray-500 dark:text-gray-400">
          © 2026 LIVETAG Admin Dashboard
        </div>

      </div>

    </div>
  );
}