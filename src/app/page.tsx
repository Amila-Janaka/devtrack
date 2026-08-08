// src/app/page.tsx
import { Job } from "@/types";
import JobCard from "@/components/JobCard";
import StatusFilter from "@/components/StatusFilter";

export default function Dashboard() {
  // We will replace this with ReactQuery fetching in Week 2
  const mockJobs: Job[] = [
    {
      id: "1",
      company: "Google",
      position: "Frontend Engineer",
      status: "Interviewing",
      dateApplied: "2026-07-18",
    },
    {
      id: "2",
      company: "Vercel",
      position: "React Developer",
      status: "Pending",
      dateApplied: "2026-07-20",
    }
  ];

  return (
    <main className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Your Applications</h1>
      </div>

      {/* Client Component */}
      <StatusFilter />

      {/* Server Components */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </main>
  );
}