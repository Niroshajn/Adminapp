import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "./components/lib/api";

export default function AdminRegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        companyName: "",
        slug: "",
        adminEmail: "",
        adminPhone: "",
        adminPassword: "",
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            setLoading(true);
            const response =
                await apiClient.post(
                    "/tenants/register",
                    {
                        companyName:
                            formData.companyName,

                        slug: formData.slug,

                        adminEmail:
                            formData.adminEmail,

                        adminPhone:
                            formData.adminPhone,

                        adminPassword:
                            formData.adminPassword,
                    }
                );
            console.log(
                "Register Success:",
                response.data
            );
            // store token if backend sends token
            if (response.data.token) {
                localStorage.setItem(
                    "token",
                    response.data.token
                );
            }

            // STORE TENANT ID
            if (response.data.tenantId) {
                localStorage.setItem(
                    "tenantId",
                    response.data.tenantId
                );
            }
            // redirect
            navigate("/planspage");
        } catch (err: any) {
            alert(
                err.response?.data?.message ||
                "An error occurred while creating the account."
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-black flex items-center justify-center px-4">
            <div className="relative w-full max-w-2xl bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm">
                {/* TOP TAG */}
                <div className="absolute top-0 right-0 bg-black dark:bg-white px-4 py-1 rounded-sm">
                    <span className="text-white dark:text-black text-sm font-medium">
                        ADMIN REGISTER
                    </span>
                </div>
                {/* LOGO */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="flex items-center justify-center border border-blue-400 w-6 h-8 bg-gray-100 dark:bg-black">
                        <span className="text-black dark:text-white text-lg font-light">
                            #
                        </span>
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-black dark:text-white">
                            LIVETAG
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            Create Admin Account
                        </p>
                    </div>
                </div>
                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >
                    {/* COMPANY NAME */}
                    <div>
                        <label className="block text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                            Company Name
                        </label>
                        <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            placeholder="Enter company name"
                            className="text-lg w-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                        />
                    </div>
                    {/* SLUG */}
                    <div>
                        <label className="block text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                            Slug
                        </label>
                        <input
                            type="text"
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            placeholder="Enter slug"
                            className="text-lg w-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                        />
                    </div>
                    {/* EMAIL */}
                    <div>
                        <label className="block text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                            Admin Email
                        </label>
                        <input
                            type="email"
                            name="adminEmail"
                            value={formData.adminEmail}
                            onChange={handleChange}
                            placeholder="Enter admin email"
                            className="text-lg w-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                        />
                    </div>

                    {/* MOBILE NUMBER */}
                    <div>
                        <label className="block text-lg font-medium text-gray-600 dark:text-gray-300 mb-2">
                            Mobile Number
                        </label>

                        <input
                            type="tel"
                            name="adminPhone"
                            value={formData.adminPhone}
                            onChange={handleChange}
                            placeholder="+919876543210"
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
                                    showPassword ? "text" : "password"
                                }
                                name="adminPassword"
                                value={formData.adminPassword}
                                onChange={handleChange}
                                placeholder="Enter password"
                                className="text-lg w-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white pr-12"
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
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
                    {/* BUTTON */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black dark:bg-white text-white dark:text-black py-3 rounded-xl font-semibold hover:opacity-90 transition"
                    >
                        {loading
                            ? "Creating Account..."
                            : "Create Account"}
                    </button>
                </form>
                {/* FOOTER */}
                <div className="mt-8 text-center text-lg text-gray-500 dark:text-gray-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-black dark:text-white font-medium hover:underline text-lg"
                    >
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}