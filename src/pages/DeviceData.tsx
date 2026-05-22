
export default function Analytics() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] dark:bg-black">
      <div className="flex gap-4">
        {/* <Sidebar /> */}
        {/* MAIN CONTENT */}
        <div className="flex-1 p-4">
          {/* TOPBAR */}
          <div className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-gray-800 rounded-3xl px-6 py-4 flex items-center justify-between mb-4 ">
            <div>
              <h1 className="text-2xl font-bold text-black dark:text-white">
                Analytics
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Monitor your device analytics
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>

  );
}