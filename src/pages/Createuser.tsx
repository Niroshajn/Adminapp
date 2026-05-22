import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import apiClient from "./components/lib/api";

export default function CreateUser() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [roles, setRoles] =
    useState<any[]>([]);

  const [
    selectedRoleId,
    setSelectedRoleId,
  ] = useState("");

  const [loading, setLoading] =
    useState(false);

  // FETCH ROLES
  useEffect(() => {

    fetchRoles();

  }, []);

  const fetchRoles = async () => {

    try {

      const response =
        await apiClient.get(
          "/platform/roles"
        );

      console.log(
        "Roles:",
        response.data
      );

      setRoles(response.data);

    } catch (error: any) {

      console.log(error);

      alert(
        error.response?.data
          ?.message ||
          "Failed to fetch roles"
      );
    }
  };

  // CREATE USER
  const handleCreateUser = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      const payload = {

        email,

        password,

        roleIds: [
          selectedRoleId,
        ],
      };

      console.log(
        "Payload:",
        payload
      );

      const response =
        await apiClient.post(
          "/platform/create-user",
          payload
        );

      console.log(
        "User Created:",
        response.data
      );

      alert(
        "User created successfully"
      );

      // RESET
      setEmail("");

      setPassword("");

      setSelectedRoleId("");

      navigate("/dashboard");

    } catch (error: any) {

      console.log(
        "Create User Error:",
        error.response?.data
      );

      alert(
        error.response?.data
          ?.message ||
          "User creation failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-black flex items-center justify-center px-4">

      <div className="w-full max-w-2xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-2xl p-10 shadow-sm">

        {/* TITLE */}
        <div className="mb-10">

          <h1 className="text-4xl font-bold text-black dark:text-white mb-3">
            Create User
          </h1>

          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Create support or super admin account
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={
            handleCreateUser
          }
          className="space-y-8"
        >

          {/* EMAIL */}
          <div>

            <label className="block text-lg font-medium mb-3 text-black dark:text-white">
              Email
            </label>

            <input
              type="email"
              required
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              className="
                w-full
                border
                border-gray-300
                dark:border-gray-700
                bg-gray-100
                dark:bg-[#1a1a1a]
                rounded-xl
                px-4
                py-3
                text-lg
                text-black
                dark:text-white
                outline-none
                focus:ring-2
                focus:ring-black
                dark:focus:ring-white
              "
            />

          </div>

          {/* PASSWORD */}
          <div>

            <label className="block text-lg font-medium mb-3 text-black dark:text-white">
              Password
            </label>

            <input
              type="password"
              required
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="
                w-full
                border
                border-gray-300
                dark:border-gray-700
                bg-gray-100
                dark:bg-[#1a1a1a]
                rounded-xl
                px-4
                py-3
                text-lg
                text-black
                dark:text-white
                outline-none
                focus:ring-2
                focus:ring-black
                dark:focus:ring-white
              "
            />

          </div>

          {/* ROLE */}
          <div>

            <label className="block text-lg font-medium mb-3 text-black dark:text-white">
              Select Role
            </label>

            <select
              required
              value={
                selectedRoleId
              }
              onChange={(e) =>
                setSelectedRoleId(
                  e.target.value
                )
              }
              className="
                w-full
                border
                border-gray-300
                dark:border-gray-700
                bg-gray-100
                dark:bg-[#1a1a1a]
                rounded-xl
                px-4
                py-3
                text-lg
                text-black
                dark:text-white
                outline-none
                focus:ring-2
                focus:ring-black
                dark:focus:ring-white
              "
            >

              <option value="">
                Select Role
              </option>

              {roles.map(
                (role) => (

                  <option
                    key={role.id}
                    value={
                      role.id
                    }
                  >

                    {role.name}

                  </option>
                )
              )}

            </select>

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-black
              dark:bg-white
              text-white
              dark:text-black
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
              : "Create User"}

          </button>

        </form>

      </div>

    </div>
  );
}