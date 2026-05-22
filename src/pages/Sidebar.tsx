import {
  LayoutDashboard,
  Folder,
  BarChart3,
  Users,
  FileText,
  Database,
  Menu,
  X,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import { useState } from "react";

export default function Sidebar() {

  const location =
    useLocation();

  const [open, setOpen] =
    useState(false);

  // GET USER
  const user =
    JSON.parse(
      localStorage.getItem("user") ||
      "{}"
    );

  // CHECK ROLE
  const isSuperAdmin =
    user?.roles?.some(
      (role: any) =>
        role.name ===
        "platform_super_admin"
    );

  // MENU
  const menu = [

    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },

    {
      name: "Plans",
      icon: BarChart3,
      path: "/dashboard/plans",
    },

    {
      name: "Tenants",
      icon: Database,
      path: "/tenants",
    },

    // SHOW USERS ONLY FOR SUPER ADMIN
    ...(isSuperAdmin
      ? [
          {
            name: "Users",
            icon: Users,
            path: "/users",
          },
        ]
      : []),

    {
      name: "Device Data",
      icon: Folder,
      path: "/device-data",
    },

    {
      name: "Reports",
      icon: FileText,
      path: "/reports",
    },
  ];

  return (
    <>

      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="
          md:hidden
          fixed
          top-4
          left-4
          z-50
          bg-white
          dark:bg-[#1a1a1a]
          p-3
          rounded-xl
          shadow-lg
          border
          border-gray-200
          dark:border-gray-700
        "
      >

        <Menu className="w-5 h-5 text-gray-700 dark:text-white" />

      </button>

      {/* MOBILE OVERLAY */}
      {open && (

        <div
          className="
            md:hidden
            fixed
            inset-0
            bg-black/40
            z-40
          "
          onClick={() =>
            setOpen(false)
          }
        />

      )}

      {/* MOBILE SIDEBAR */}
      <div
        className={`
          md:hidden
          fixed
          top-0
          left-0
          h-full
          w-72
          bg-white
          dark:bg-[#111111]
          z-50
          shadow-2xl
          p-5
          transform
          transition-transform
          duration-300
          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">

          <h1 className="text-xl font-bold text-black dark:text-white">
            LIVETAG
          </h1>

          <button
            onClick={() =>
              setOpen(false)
            }
          >

            <X className="w-5 h-5 text-gray-700 dark:text-white" />

          </button>

        </div>

        {/* MENU */}
        <div className="space-y-2">

          {menu.map((item) => {

            const Icon =
              item.icon;

            const active =
              location.pathname ===
              item.path;

            return (

              <Link
                key={item.name}
                to={item.path}
                onClick={() =>
                  setOpen(false)
                }
                className={`
                  w-full
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-2xl
                  transition
                  ${
                    active
                      ? "bg-black text-white"
                      : "hover:bg-gray-100 dark:hover:bg-[#1f1f1f] text-gray-700 dark:text-gray-300"
                  }
                `}
              >

                <Icon className="w-5 h-5" />

                <span>
                  {item.name}
                </span>

              </Link>
            );
          })}

        </div>

      </div>

      {/* DESKTOP SIDEBAR */}
      <div
        className="
          min-h-screen
          hidden
          md:flex
          w-72
          bg-[#f5f5f5]
          dark:bg-[#111111]
          border-r
          border-gray-200
          dark:border-gray-800
          p-5
          flex-col
        "
      >

        {/* LOGO */}
        <div className="flex items-center gap-3 mb-10">

          <div className="flex items-center justify-center border border-blue-400 w-6 h-8 bg-gray-100 dark:bg-black">

            <span className="text-black dark:text-white text-xl font-light">
              #
            </span>

          </div>

          <div>

            <h1 className="text-3xl font-bold text-black dark:text-white">
              LIVETAG
            </h1>

          </div>

        </div>

        {/* MENU */}
        <div className="space-y-2">

          {menu.map((item) => {

            const Icon =
              item.icon;

            const active =
              location.pathname ===
              item.path;

            return (

              <Link
                key={item.name}
                to={item.path}
                className={`
                  w-full
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-2xl
                  transition
                  text-xl
                  ${
                    active
                      ? "bg-black text-white"
                      : "hover:bg-gray-100 dark:hover:bg-[#1f1f1f] text-gray-700 dark:text-gray-300"
                  }
                `}
              >

                <Icon className="w-5 h-5" />

                <span>
                  {item.name}
                </span>

              </Link>
            );
          })}

        </div>

      </div>

    </>
  );
}