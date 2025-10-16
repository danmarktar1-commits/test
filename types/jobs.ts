export type JobStatus = "queued" | "processing" | "succeeded" | "failed";

export interface JobSummary {
  id: string;
  status: JobStatus;
  filename: string;
  mimeType: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobRecord extends JobSummary {
  sourceImageDataUrl?: string;
  resultImages: string[];
  error?: string | null;
}

export type PublicJobRecord = JobSummary & {
  resultImages: string[];
  error?: string | null;
};
