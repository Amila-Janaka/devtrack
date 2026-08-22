// src/components/StatusFilter.tsx
"use client"; // This line is crucial! It tells Next.js this runs in the browser.

import { JobStatus } from "@/types";

interface StatusFilterProps {
    activeFilter: JobStatus | "All";
    setActiveFilter: (status: JobStatus | "All") => void;
}

export default function StatusFilter({ activeFilter, setActiveFilter }: StatusFilterProps) {
    const statuses: (JobStatus | "All")[] = ["All", "Pending", "Interviewing", "Offer", "Rejected"];

    return (
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {statuses.map((status) => (
                <button
                    key={status}
                    onClick={() => setActiveFilter(status)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === status
                        ? "bg-black text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                >
                    {status}
                </button>
            ))}
        </div>
    );
}