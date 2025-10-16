import { randomUUID } from "crypto";
import type { JobRecord, JobStatus, PublicJobRecord } from "@/types/jobs";
import { getNanoBananaClient } from "@/app/lib/ai";

interface EnqueueJobInput {
  filename: string;
  mimeType: string;
  sourceImageDataUrl: string;
}

const jobStore = new Map<string, JobRecord>();

function nowIso() {
  return new Date().toISOString();
}

function deriveBase64Payload(dataUrl: string): string {
  const commaIndex = dataUrl.indexOf(",");
  if (commaIndex === -1) {
    return dataUrl;
  }

  return dataUrl.slice(commaIndex + 1);
}

export function listJobs(): JobRecord[] {
  return Array.from(jobStore.values());
}

export function getJob(jobId: string): JobRecord | undefined {
  return jobStore.get(jobId);
}

function persistJob(job: JobRecord) {
  jobStore.set(job.id, job);
}

function updateJob(jobId: string, updates: Partial<JobRecord>) {
  const job = jobStore.get(jobId);
  if (!job) {
    return;
  }

  const nextJob: JobRecord = {
    ...job,
    ...updates,
    updatedAt: nowIso()
  };

  persistJob(nextJob);
}

function setJobStatus(jobId: string, status: JobStatus, error?: string | null) {
  updateJob(jobId, {
    status,
    error: error ?? null
  });
}

async function runJob(jobId: string) {
  const job = jobStore.get(jobId);
  if (!job) {
    return;
  }

  setJobStatus(jobId, "processing");

  try {
    const client = getNanoBananaClient();
    const base64Payload = job.sourceImageDataUrl ? deriveBase64Payload(job.sourceImageDataUrl) : "";

    // Simulate potential upstream failure in a small percentage of cases.
    if (Math.random() < 0.08) {
      throw new Error("Nano Banana API returned an unexpected error");
    }

    const variations = await client.generateVariations({
      sourceImageBase64: base64Payload,
      variationCount: 3
    });

    updateJob(jobId, {
      resultImages: variations,
      status: "succeeded",
      error: null
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    updateJob(jobId, {
      status: "failed",
      error: message,
      resultImages: []
    });
  }
}

function scheduleJob(jobId: string) {
  setTimeout(() => {
    void runJob(jobId);
  }, 600);
}

export function enqueueJob({ filename, mimeType, sourceImageDataUrl }: EnqueueJobInput): JobRecord {
  const now = nowIso();
  const job: JobRecord = {
    id: randomUUID(),
    filename,
    mimeType,
    status: "queued",
    createdAt: now,
    updatedAt: now,
    sourceImageDataUrl,
    resultImages: [],
    error: null
  };

  persistJob(job);
  scheduleJob(job.id);

  return job;
}

export function toPublicJob(job: JobRecord): PublicJobRecord {
  const { sourceImageDataUrl: _source, ...rest } = job;
  return rest;
}

export function listPublicJobs(): PublicJobRecord[] {
  return listJobs().map(toPublicJob);
}

export function getPublicJob(jobId: string): PublicJobRecord | undefined {
  const job = getJob(jobId);
  return job ? toPublicJob(job) : undefined;
}
