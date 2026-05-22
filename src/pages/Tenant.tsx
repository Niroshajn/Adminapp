import { useEffect, useState } from "react";
import apiClient from "./components/lib/api";
import { Card, CardContent } from "./components/ui/card";
import { Trash2 } from "lucide-react";
import { Button } from "./components/ui/button";
import { DeleteModal } from "../modal/DeleteModal";
import { useNavigate } from "react-router-dom";

type Tenant = {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
};

type TenantStats = {
  total: number;
  active: number;
  inactive: number;
};

export default function Tenants() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [stats, setStats] = useState<TenantStats | null>(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("user") || "{}"
  );
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedTenantId, setSelectedTenantId] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);
  const isSuperAdmin = currentUser?.roles?.some(
    (role: any) =>
      role.name === "platform_super_admin"
  );

  if (!isSuperAdmin) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500 text-3xl font-bold">
        Access Denied
      </div>
    );
  }

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const [tRes, sRes] = await Promise.all([
        apiClient.get("/platform/tenants", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        apiClient.get("/platform/tenants/stats", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setTenants(tRes.data);
      setStats(sRes.data);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (
    id: string,
    currentStatus: boolean
  ) => {
    try {
      setActionLoading(id);

      const token = localStorage.getItem("token");

      await apiClient.patch(
        `/platform/tenants/${id}/change-status`,
        { isActive: !currentStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchAll();
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setActionLoading("");
    }
  };
  const handleDeleteTenant = async () => {
    try {
      setDeleteLoading(true);

      const token = localStorage.getItem("token");

      await apiClient.delete(
        `/platform/tenants/${selectedTenantId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTenants((prev) =>
        prev.filter((t) => t.id !== selectedTenantId)
      );

      setDeleteModal(false);

      alert("Tenant deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-white p-10 rounded-lg shadow-lg">

      {/* HEADER */}
      <div className="mb-6 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Tenants Management
        </h1>
        <p className="text-gray-500">
          Super admin control panel
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            Total: {stats?.total}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-green-600">
            Active: {stats?.active}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-red-600">
            Inactive: {stats?.inactive}
          </CardContent>
        </Card>
      </div>

      {/* TABLE */}
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full">

            <thead>
              <tr className="border-b text-left text-lg">
                <th className="p-4">Name</th>
                <th>Slug</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {tenants.map((t) => (
                <tr
                  key={t.id}
                  className="border-b"
                >

                  <td
                    className="p-4 font-medium text-blue-600 cursor-pointer hover:underline"
                    onClick={() => navigate(`/tenants/${t.id}`)}
                  >
                    {t.name}
                  </td>
                  <td>{t.slug}</td>

                  <td>
                    <span
                      className={
                        t.isActive
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {t.isActive
                        ? "Active"
                        : "Inactive"}
                    </span>
                  </td>

                  <td>
                    {new Date(
                      t.createdAt
                    ).toLocaleString()}
                  </td>

                  {/* ACTIONS */}
                  <td className="flex gap-2 p-2">

                    {/* TOGGLE STATUS */}
                    {/* TOGGLE STATUS */}
                    <button
                      disabled={actionLoading === t.id}
                      onClick={() =>
                        handleToggleStatus(t.id, t.isActive)
                      }
                      className={`px-3 py-1 text-sm rounded text-white transition
    ${t.isActive
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-gray-500 hover:bg-gray-600"
                        }
    disabled:opacity-50
  `}
                    >
                      {t.isActive ? "Deactivate" : "Activate"}
                    </button>

                    {/* DELETE */}
                    <Button
                      variant="destructive"
                      size="sm"
                      className="rounded-xl"
                      onClick={() => {
                        setSelectedTenantId(t.id);
                        setDeleteModal(true);
                      }}
                    >
                      <Trash2 size={15} className="mr-2" />
                      Delete
                    </Button>

                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </CardContent>
      </Card>
      <DeleteModal
        open={deleteModal}
        onCancel={() => setDeleteModal(false)}
        onConfirm={handleDeleteTenant}
      />
    </div>
  );
}