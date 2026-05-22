import axios from "axios";
import { toast } from "react-toastify";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

// REQUEST INTERCEPTOR
apiClient.interceptors.request.use(
  (config) => {

    // TOKEN
    const token =
      localStorage.getItem("token");

    // TENANT ID
    const tenantId =
      localStorage.getItem("tenantId");

    // TENANT SLUG
    const tenantSlug =
      localStorage.getItem("tenantSlug");

    // ADD TOKEN
    if (token) {

      config.headers =
        config.headers || {};

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    // ADD TENANT ID
    if (tenantId) {

      config.headers =
        config.headers || {};

      config.headers["x-tenant-id"] =
        tenantId;
    }

    // OPTIONAL
    if (tenantSlug) {

      config.headers =
        config.headers || {};

      config.headers["x-tenant-slug"] =
        tenantSlug;
    }

    console.log(
      "Tenant ID:",
      tenantId
    );

    console.log(
      "Tenant Slug:",
      tenantSlug
    );

    console.log(
      "Token:",
      token
    );

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR
apiClient.interceptors.response.use(
  (response) => response,

  (error) => {

    if (!error.response) {

      toast.error(
        "Server unreachable"
      );

      return Promise.reject(error);
    }

    // 401
    if (
      error.response.status === 401
    ) {

      toast.error(
        "Unauthorized"
      );

      localStorage.removeItem("token");
    }

    return Promise.reject(error);
  }
);

export default apiClient;