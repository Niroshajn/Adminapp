import { ArrowLeft } from "lucide-react";
export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-black flex items-center justify-center px-4">
      <div className="relative w-full max-w-md bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm">
        {/* TOP TAG */}
        <div className="absolute -top-0 right-0 bg-black dark:bg-white px-4 py-1 rounded-sm">
          <span className="text-white dark:text-black text-sm font-medium">
            FORGOT PASSWORD
          </span>
        </div>
        {/* HEADER */}
        <div className="mb-8">
          <button className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white mb-6">
            <ArrowLeft size={18} />
            Back
          </button>
          <h1 className="text-3xl font-bold text-black dark:text-white">
            Reset your password
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Enter your email address and we’ll send you a reset link.
          </p>
        </div>
        {/* FORM */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-gray-100 dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 text-black dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black dark:bg-white text-white dark:text-black py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
}