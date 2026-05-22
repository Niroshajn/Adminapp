import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "./components/lib/api";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

type Tenant = {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
};

export default function TenantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTenant();
  }, []);

  const fetchTenant = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await apiClient.get(
        `/platform/tenants/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTenant(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch tenant");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!tenant) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500">
        Tenant not found
      </div>
    );
  }

  return (
    <div className="p-6">
      <Button
        className="mb-4"
        onClick={() => navigate(-1)}
      >
        Back
      </Button>

      <Card>
        <CardContent className="p-6 space-y-4">

          <h1 className="text-2xl font-bold">
            Tenant Details
          </h1>

          <div>
            <strong>ID:</strong> {tenant.id}
          </div>

          <div>
            <strong>Name:</strong> {tenant.name}
          </div>

          <div>
            <strong>Slug:</strong> {tenant.slug}
          </div>

          <div>
            <strong>Status:</strong>{" "}
            {tenant.isActive ? "Active" : "Inactive"}
          </div>

          <div>
            <strong>Created At:</strong>{" "}
            {new Date(
              tenant.createdAt
            ).toLocaleString()}
          </div>

        </CardContent>
      </Card>
    </div>
  );
}