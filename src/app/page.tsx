import { Job } from "@/types";
import Link from "next/link";

export default function Dashboard() {
  const mockJob: Job = {
    id: "123-abc",
    company: "Google",
    position: "Frontend Engineer",
    status: "Interviewing",
    dateApplied: "2026-07-18"
  }
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Devtrack Dashboard</h1>
      <Link href={`/job/${mockJob.id}`}>
        <div className="border p-4 rounded-md shadow-sm max-w-sm">
          <h2 className="text-xl font-semibold">{mockJob.position}</h2>
          <h3 className="text-gray-600 text-lg mb-2">{mockJob.company}</h3>
          <div className="flex justify-between items-center mt-4 text-sm">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
              {mockJob.status}
            </span>
            <span className="text-gray-500">Applied: {mockJob.dateApplied}</span>
          </div>
        </div>
      </Link>
    </main>
  )
}