import { Job } from "@/types";

export async function fetchJobs(): Promise<Job[]> {
  const response = await fetch("/api/jobs");

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
}
