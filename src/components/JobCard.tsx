// src/components/JobCard.tsx
import { Job } from "@/types";
import Link from "next/link";

export default function JobCard({ job }: { job: Job }) {
    return (
        <Link href={`/job/${job.id}`}>
            <div className="border p-5 rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow cursor-pointer block mb-4">
                <h2 className="text-xl font-semibold">{job.position}</h2>
                <h3 className="text-gray-600 text-lg mb-2">{job.company}</h3>

                <div className="flex justify-between items-center mt-4 text-sm">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                        {job.status}
                    </span>
                    <span className="text-gray-500">Applied: {job.dateApplied}</span>
                </div>
            </div>
        </Link>
    );
}