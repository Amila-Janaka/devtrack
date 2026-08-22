"use client";

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { JobStatus } from '@/types'
import { fetchJobs } from '@/lib/api';
import JobCard from './JobCard';
import StatusFilter from './StatusFilter';

export default function DashboardClient() {
    const [activeFilter, setActiveFilter] = useState<JobStatus | "All">("All");

    const { data: jobs, isLoading, isError } = useQuery({
        queryKey: ["jobs"],
        queryFn: fetchJobs,
    });
    if (isLoading) return <div className='animate-pulse text-gray-500'>Loading your appplication...</div>
    if (isError) return <div className="text-red-500">Failed to load jobs.</div>;
    if (!jobs) return null;

    const filteredJobs = jobs.filter((job) =>
        activeFilter === "All" ? true : job.status === activeFilter
    );

    return (
        <div>
            <StatusFilter activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
                {filteredJobs.length === 0 ? (
                    <p className='text-gray-500 col-span-full'>No Jobs found in this status</p>
                ) : (
                    filteredJobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))
                )}
            </div>
        </div>
    )
}