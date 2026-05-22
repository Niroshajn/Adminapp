// src/pages/CreateUser.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "./components/lib/api";

export default function CreateUser() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [roleName, setRoleName] =
    useState("user");

  const [loading, setLoading] =
    useState(false);

  const handleCreateUser = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      // API CALL
      const response =
        await apiClient.post(
          "/platform/auth/create-user",
          {
            email,
            password,
          }
        );

      console.log(
        "User Created:",
        response.data
      );

      alert("Account created successfully");

      if (
        roleName === "super_admin"
      ) {
        navigate("/admin");
      } else {
        navigate("/planspage");
      }

    } catch (error: any) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "User creation failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl border p-10 shadow-sm">
        {/* TITLE */}
        <div className="mb-10">

          <h1 className="text-4xl font-bold mb-3">
            Create Account
          </h1>

          <p className="text-gray-500 text-lg">
            Create Super Admin or User Account
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleCreateUser}
          className="space-y-8"
        >

          {/* EMAIL */}
          <div>

            <label className="block text-lg font-medium mb-3">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                text-lg
                outline-none
                focus:ring-2
                focus:ring-black
              "
              required
            />

          </div>

          {/* PASSWORD */}
          <div>

            <label className="block text-lg font-medium mb-3">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                text-lg
                outline-none
                focus:ring-2
                focus:ring-black
              "
              required
            />

          </div>

          {/* ROLE */}
          <div>

          </div>
          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-black
              text-white
              py-4
              rounded-xl
              text-xl
              font-semibold
              hover:opacity-90
              transition
              disabled:opacity-50
            "
          >
            {loading
              ? "Creating..."
              : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}