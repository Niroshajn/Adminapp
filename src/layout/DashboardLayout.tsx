import { Outlet } from "react-router-dom";
import Sidebar from "../pages/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#f5f5f5] dark:bg-black">
      
      <Sidebar />

      <main className="flex-1 p-4">
        <Outlet />
      </main>

    </div>
  );
}