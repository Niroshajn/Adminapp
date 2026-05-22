import {
  TrendingUp,
  TrendingDown,
  Plus,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "./components/ui/card";

import { Button } from "./components/ui/button";

import {
  useEffect,
  useState,
} from "react";

import apiClient from "./components/lib/api";

import {
  useNavigate,
} from "react-router-dom";

export default function Dashboard() {

  const [user, setUser] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const navigate =
    useNavigate();

  useEffect(() => {

    fetchMe();

  }, []);

  const fetchMe = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await apiClient.get(
          "/platform/auth/me",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      console.log(
        "ME API:",
        response.data
      );

      setUser(response.data);

    } catch (error: any) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unauthorized"
      );

      navigate("/");

    } finally {

      setLoading(false);
    }
  };

  // ROLE CHECK
  const isSuperAdmin =
    user?.roles?.some(
      (role: any) =>
        role.name ===
        "platform_super_admin"
    );

  const isSupport =
    user?.roles?.some(
      (role: any) =>
        role.name ===
        "support"
    );

  if (loading) {

    return (
      <div className="h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#f5f5f5] dark:bg-black">

      <div className="flex gap-4">

        {/* MAIN CONTENT */}
        <div className="flex-1 p-4">

          {/* TOPBAR */}
          <div className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-3xl px-6 py-4 flex items-center justify-between mb-4">

            <div>

              <h1 className="text-2xl font-bold text-black dark:text-white">
                Dashboard
              </h1>

              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Monitor your platform
              </p>

            </div>

            <div className="flex items-center gap-3">

              {/* ADD USER BUTTON ONLY FOR SUPER ADMIN */}
              {isSuperAdmin && (
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() =>
                      navigate(
                        "/create-user"
                      )
                    }
                    className="rounded-xl flex items-center gap-2 boarder border-blue-500 text-blue-500"
                  >

                    <Plus size={18} />

                    Add User

                  </Button>
                </div>



              )}

              {/* ROLE BADGE */}

              <Button
                onClick={() =>
                  navigate(
                    "/register"
                  )
                }
                className="rounded-xl flex items-center gap-2 boarder border-blue-500 text-blue-500"
              >

                <Plus size={18} />

                Tenant Register

              </Button>

              <Button
                variant="outline"
                className="rounded-xl capitalize"
              >

                {user?.roles?.[0]?.name
                  ?.replaceAll("_", " ") || "User"}

              </Button>
            </div>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

            {/* CARD 1 */}
            <Card className="rounded-3xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800">

              <CardContent className="p-7">

                <div className="flex items-center justify-between mb-5">

                  <p className="text-gray-500 dark:text-gray-400">
                    Total Devices
                  </p>

                  <div className="flex items-center gap-1 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">

                    <TrendingUp className="w-4 h-4 text-green-500" />

                    <span className="text-sm font-medium text-green-500">
                      +12%
                    </span>

                  </div>

                </div>

                <h1 className="text-5xl font-bold text-black dark:text-white mb-5">
                  1,250
                </h1>

                <p className="font-semibold text-black dark:text-white">
                  Active devices increased
                </p>

                <p className="text-gray-500 dark:text-gray-400 mt-2">
                  Updated from last 30 days
                </p>

              </CardContent>

            </Card>

            {/* CARD 2 */}
            <Card className="rounded-3xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800">

              <CardContent className="p-7">

                <div className="flex items-center justify-between mb-5">

                  <p className="text-gray-500 dark:text-gray-400">
                    Offline Devices
                  </p>

                  <div className="flex items-center gap-1 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">

                    <TrendingDown className="w-4 h-4 text-red-500" />

                    <span className="text-sm font-medium text-red-500">
                      -8%
                    </span>

                  </div>

                </div>

                <h1 className="text-5xl font-bold text-black dark:text-white mb-5">
                  128
                </h1>

                <p className="font-semibold text-black dark:text-white">
                  Devices need attention
                </p>

                <p className="text-gray-500 dark:text-gray-400 mt-2">
                  Reduced compared to yesterday
                </p>

              </CardContent>

            </Card>

            {/* CARD 3 */}
            <Card className="rounded-3xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800">

              <CardContent className="p-7">

                <div className="flex items-center justify-between mb-5">

                  <p className="text-gray-500 dark:text-gray-400">
                    Active Users
                  </p>

                  <div className="flex items-center gap-1 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">

                    <TrendingUp className="w-4 h-4 text-green-500" />

                    <span className="text-sm font-medium text-green-500">
                      +18%
                    </span>

                  </div>

                </div>

                <h1 className="text-5xl font-bold text-black dark:text-white mb-5">
                  45,678
                </h1>

                <p className="font-semibold text-black dark:text-white">
                  User retention improved
                </p>

                <p className="text-gray-500 dark:text-gray-400 mt-2">
                  Strong engagement growth
                </p>

              </CardContent>

            </Card>

            {/* CARD 4 */}
            <Card className="rounded-3xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800">

              <CardContent className="p-7">

                <div className="flex items-center justify-between mb-5">

                  <p className="text-gray-500 dark:text-gray-400">
                    System Health
                  </p>

                  <div className="flex items-center gap-1 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">

                    <TrendingUp className="w-4 h-4 text-green-500" />

                    <span className="text-sm font-medium text-green-500">
                      +4%
                    </span>

                  </div>

                </div>

                <h1 className="text-5xl font-bold text-black dark:text-white mb-5">
                  99%
                </h1>

                <p className="font-semibold text-black dark:text-white">
                  Stable performance
                </p>

                <p className="text-gray-500 dark:text-gray-400 mt-2">
                  All services running normally
                </p>

              </CardContent>

            </Card>

          </div>

        </div>

      </div>

    </div>
  );
}