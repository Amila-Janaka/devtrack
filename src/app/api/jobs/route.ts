// src/app/api/jobs/route.ts
import { NextResponse } from "next/server";
import { Job } from "@/types";

// Fake Database (Stored in memory. Will reset if the server restarts)
let mockDatabase: Job[] = [
  {
    id: "1",
    company: "Google",
    position: "Frontend Engineer",
    status: "Interviewing",
    dateApplied: "2026-08-01",
  },
  {
    id: "2",
    company: "Vercel",
    position: "React Developer",
    status: "Pending",
    dateApplied: "2026-08-05",
  },
];

// Handle GET requests (Fetch all jobs)
export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log(mockDatabase);
  
  return NextResponse.json(mockDatabase);
}
// Handle POST requests (Create a new job)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newJob: Job = {
      id: Math.random().toString(36).substring(7),
      company: body.company,
      position: body.position,
      status: body.status,
      dateApplied: new Date().toISOString().split("T")[0],
    };
    mockDatabase.push(newJob);

    await new Promise((resolve) => setTimeout(resolve, 500));
    return NextResponse.json(newJob, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create job" },
      { status: 500 },
    );
  }
}
