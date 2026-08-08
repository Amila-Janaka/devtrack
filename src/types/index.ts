export type JobStatus = "Pending" | "Interviewing" | "Rejected" | "Offer";

export interface Job {
  id: string;
  company: string;
  position: string;
  status: JobStatus;
  dateApplied: string;
  salaryRange?: string;
  url?: string;
  notes?: string;
}
