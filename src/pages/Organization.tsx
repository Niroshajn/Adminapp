import {
  MoreVertical,
} from "lucide-react";
import { Checkbox } from "./components/ui/checkbox";
export default function Organization() {
  const sections = [
    {
      id: 1,
      header: "Cover page",
      type: "Cover page",
      limit: 5,
    },
    {
      id: 2,
      header: "Table of contents",
      type: "Table of contents",
      limit: 24,
    },
    {
      id: 3,
      header: "Executive summary",
      type: "Narrative",
      limit: 13,
    },
    {
      id: 4,
      header: "Technical approach",
      type: "Narrative",
      limit: 23,
    },
    {
      id: 5,
      header: "Design",
      type: "Narrative",
      limit: 18,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex gap-4">
        {/* MAIN */}
        <div className="flex-1 p-4">
        <div className="flex-1 bg-white rounded-3xl">
          {/* TOP */}
          <div className="mb-8 p-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Organization Page
            </h1>
            <p className="text-gray-500 mt-2">
              Manage organization sections
            </p>
          </div>
          {/* TABLE */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden">
            {/* HEADER */}
            <div className="grid grid-cols-4 items-center px-6 py-4 bg-gray-50 border-b text-sm font-semibold text-gray-700">
              <div className="flex items-center gap-4">
              <Checkbox />
                <span>Header</span>
              </div>
              <div>Section Type</div>
              <div>Limit</div>
              <div></div>
            </div>
            {/* ROWS */}
            {sections.map((section) => (
              <div
                key={section.id}
                className="grid grid-cols-4 items-center px-6 py-5 border-b bg-white hover:bg-gray-50 transition"
              >
                {/* LEFT */}
                <div className="flex items-center gap-4">
                  <Checkbox />
                  <span className="font-medium text-gray-900">
                    {section.header}
                  </span>
                </div>
                {/* TYPE */}
                <div>
                  <span className="px-3 py-1 rounded-full border border-gray-200 bg-gray-50 text-sm text-gray-600">
                    {section.type}
                  </span>
                </div>
                {/* LIMIT */}
                <div className="font-medium text-gray-900">
                  {section.limit}
                </div>
                {/* MENU */}
                <div className="flex justify-end">
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition">
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}