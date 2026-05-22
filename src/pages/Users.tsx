import {
  useEffect,
  useState,
} from "react";

import apiClient from "./components/lib/api";

import {
  Card,
  CardContent,
} from "./components/ui/card";

import { Button } from "./components/ui/button";
import { DeleteModal } from "../modal/DeleteModal";
import {
  Pencil,
  Trash2,
} from "lucide-react";

export default function Users() {

  const [users, setUsers] =
    useState<any[]>([]);

  const [roles, setRoles] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [editingUserId,
    setEditingUserId] =
    useState("");

  const [selectedRoleId,
    setSelectedRoleId] =
    useState("");

  const [deleteModal, setDeleteModal] =
    useState(false);

  const [selectedUserId,
    setSelectedUserId] =
    useState("");

  const [deleteLoading,
    setDeleteLoading] =
    useState(false);


  useEffect(() => {

    fetchUsers();
    fetchRoles();

  }, []);

  // GET USERS
  const fetchUsers = async () => {

    try {
      const token =
        localStorage.getItem("token");
      const response =
        await apiClient.get(
          "/platform/users",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      console.log(
        "Users:",
        response.data
      );

      setUsers(response.data);

    } catch (error) {

      console.log(error);

      alert(
        "Failed to fetch users"
      );

    } finally {

      setLoading(false);
    }
  };

  // GET ROLES
  const fetchRoles = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const response =
        await apiClient.get(
          "/platform/roles",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setRoles(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  // UPDATE ROLE
  const handleUpdateRole = async (
    userId: string
  ) => {

    try {

      const token =
        localStorage.getItem("token");

      await apiClient.put(
        `/platform/user/${userId}/roles`,
        {
          roleIds: [
            selectedRoleId,
          ],
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert(
        "Role updated successfully"
      );

      setEditingUserId("");
      fetchUsers();

    } catch (error) {

      console.log(error);

      alert(
        "Failed to update role"
      );
    }
  };

  // DELETE USER
  const handleDeleteUser = async () => {

    try {

      setDeleteLoading(true);

      const token =
        localStorage.getItem("token");

      await apiClient.delete(
        `/platform/users/${selectedUserId}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setUsers(
        users.filter(
          (u: any) =>
            u.id !== selectedUserId
        )
      );

      setDeleteModal(false);

      alert("User deleted");

    } catch (error) {

      console.log(error);

      alert("Delete failed");

    } finally {

      setDeleteLoading(false);
    }
  };

  // CHECK SUPER ADMIN
  const currentUser =
    JSON.parse(
      localStorage.getItem("user") ||
      "{}"
    );

  const isSuperAdmin =
    currentUser?.roles?.some(
      (role: any) =>
        role.name ===
        "platform_super_admin"
    );

  // BLOCK SUPPORT USER
  if (!isSuperAdmin) {

    return (

      <div className="h-screen flex items-center justify-center text-3xl font-bold text-red-500">

        Access Denied

      </div>
    );
  }

  if (loading) {

    return (

      <div className="h-screen flex items-center justify-center text-2xl">

        Loading...

      </div>
    );
  }

  return (

      <div className="bg-white p-6 rounded-md shadow-lg">

      {/* TOPBAR */}
      <div className="mb-10">

        <div className="flex-1 p-4">

          {/* TOPBAR */}
          <div className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-xl px-6 py-4 mb-4">

            <h1 className="text-2xl font-bold text-black dark:text-white">
              Users
            </h1>

            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Manage platform users
            </p>

          </div>

          {/* USERS */}
          <div className="space-y-4">

         <Card className="rounded-xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800">

            <CardContent className="p-0 overflow-x-auto">

              <table className="w-full">

                {/* HEADER */}
                <thead className="border-b border-gray-200 dark:border-gray-800">

                  <tr className="text-left">

                    <th className="px-6 py-4 text-lg font-bold text-gray-700 dark:text-gray-400">
                      Email
                    </th>

                    <th className="px-6 py-4 text-lg font-bold text-gray-700 dark:text-gray-400">
                      Current Role
                    </th>

                    <th className="px-6 py-4 text-lg font-bold text-gray-700 dark:text-gray-400">
                      Created At
                    </th>

                   

                    <th className="px-6 py-4 text-lg font-bold text-gray-700 dark:text-gray-400">
                      Actions
                    </th>

                  </tr>

                </thead>

                {/* BODY */}
                <tbody>

                  {users.map((user) => (

                    <tr
                      key={user.id}
                      className="border-b border-gray-100 dark:border-gray-800"
                    >

                      {/* EMAIL */}
                      <td className="px-6 py-5 text-black dark:text-white font-medium">
                        {user.email}
                      </td>
                      {/* ROLE */}
                      <td className="px-6 py-5">
                        {editingUserId === user.id ? (
                          <div className="flex items-center gap-2">
                          <select
                              value={selectedRoleId}
                              onChange={(e) =>
                                setSelectedRoleId(
                                  e.target.value
                                )
                              }
                              className="
                                border
                                border-gray-300
                                dark:border-gray-700
                                bg-gray-100
                                dark:bg-[#1a1a1a]
                                rounded-xl
                                px-3
                                py-2
                                text-black
                                dark:text-white
                              "
                            >

                              <option value="">
                                Select Role
                              </option>

                              {roles.map((role) => (

                                <option
                                  key={role.id}
                                  value={role.id}
                                >

                                  {role.name}

                                </option>
                              ))}

                            </select>

                            <Button
                              size="sm"
                              onClick={() =>
                                handleUpdateRole(
                                  user.id
                                )
                              }
                            >
                              Save
                            </Button>

                          </div>

                        ) : (

                          <span className="capitalize text-gray-700 dark:text-gray-300">

                            {user.roles?.[0]?.name
                              ?.replaceAll("_", " ")}

                          </span>
                        )}

                      </td>

                      {/* CREATED */}
                      <td className="px-6 py-5 text-gray-600 dark:text-gray-400 text-sm">

                        {new Date(
                          user.createdAt
                        ).toLocaleString()}

                      </td>

                      {/* UPDATED */}
                     

                      {/* ACTIONS */}
                      <td className="px-6 py-5">

                        <div className="flex items-center gap-3">

                          {/* EDIT */}
                          {editingUserId !==
                            user.id && (

                            <Button
                              variant="outline"
                              size="sm"
                              className="rounded-xl"
                              onClick={() => {

                                setEditingUserId(
                                  user.id
                                );

                                setSelectedRoleId(
                                  user.roles?.[0]
                                    ?.id || ""
                                );
                              }}
                            >

                              <Pencil
                                size={15}
                                className="mr-2"
                              />

                              Edit

                            </Button>
                          )}

                          {/* DELETE */}
                          <Button
                            variant="destructive"
                            size="sm"
                            className="rounded-xl"
                            onClick={() => {

                              setSelectedUserId(
                                user.id
                              );

                              setDeleteModal(true);
                            }}
                          >

                            <Trash2
                              size={15}
                              className="mr-2"
                            />

                            Delete

                          </Button>

                        </div>

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </CardContent>

          </Card>
           

          </div>

        </div>

      </div>
      <DeleteModal
        open={deleteModal}
        onCancel={() =>
          setDeleteModal(false)
        }
        onConfirm={handleDeleteUser}
      />
    </div>
  );
}