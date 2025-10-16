"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { PublicJobRecord } from "@/types/jobs";

interface JobStatusListProps {
  pollIntervalMs?: number;
  highlightedJobId?: string | null;
}

type JobsResponse = {
  jobs: PublicJobRecord[];
};

const STATUS_LABELS: Record<PublicJobRecord["status"], string> = {
  queued: "Queued",
  processing: "Processing",
  succeeded: "Complete",
  failed: "Failed"
};

const STATUS_CLASS: Record<PublicJobRecord["status"], string> = {
  queued: "status status--queued",
  processing: "status status--processing",
  succeeded: "status status--succeeded",
  failed: "status status--failed"
};

function formatMimeType(mimeType: string): string {
  const [, subtype] = mimeType.split("/");
  return subtype ? subtype.toUpperCase() : mimeType.toUpperCase();
}

export function JobStatusList({ pollIntervalMs = 4000, highlightedJobId }: JobStatusListProps) {
  const [jobs, setJobs] = useState<PublicJobRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = useCallback(async (showLoadingIndicator = false) => {
    if (showLoadingIndicator) {
      setIsLoading(true);
    }

    try {
      const response = await fetch("/api/jobs", {
        method: "GET",
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`Failed to load jobs (${response.status})`);
      }

      const payload = (await response.json()) as JobsResponse;
      if (!Array.isArray(payload.jobs)) {
        throw new Error("Unexpected server response when loading jobs.");
      }

      setJobs(
        payload.jobs
          .slice()
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      );
      setError(null);
    } catch (exception) {
      const message = exception instanceof Error ? exception.message : "Unable to load jobs.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchJobs(true);
    const interval = setInterval(() => {
      void fetchJobs();
    }, pollIntervalMs);

    return () => {
      clearInterval(interval);
    };
  }, [fetchJobs, pollIntervalMs]);

  const highlightedIndex = useMemo(
    () => (highlightedJobId ? jobs.findIndex((job) => job.id === highlightedJobId) : -1),
    [highlightedJobId, jobs]
  );

  return (
    <section className="panel">
      <header className="panel__header">
        <div>
          <h2 className="panel__title">Processing jobs</h2>
          <p className="panel__subtitle">Uploads are processed asynchronously. Refresh happens automatically every few seconds.</p>
        </div>
        <button
          className="button button--ghost"
          type="button"
          onClick={() => void fetchJobs(true)}
          disabled={isLoading}
        >
          Refresh
        </button>
      </header>

      {isLoading && <p className="muted">Loading jobs...</p>}
      {error && !isLoading && <p className="alert alert--error">{error}</p>}

      {!isLoading && jobs.length === 0 && !error && <p className="muted">No jobs yet. Upload an image to get started.</p>}

      <ul className="job-list">
        {jobs.map((job, index) => (
          <li
            key={job.id}
            className={`job-card${index === highlightedIndex ? " job-card--highlight" : ""}`}
          >
            <header className="job-card__header">
              <div>
                <p className="job-card__title">{job.filename}</p>
                <p className="job-card__meta">
                  Created {new Date(job.createdAt).toLocaleString()} · Updated {new Date(job.updatedAt).toLocaleTimeString()} · {formatMimeType(job.mimeType)}
                </p>
              </div>
              <span className={STATUS_CLASS[job.status]}>{STATUS_LABELS[job.status]}</span>
            </header>

            {job.error && job.status === "failed" && (
              <p className="alert alert--error">{job.error}</p>
            )}

            {job.resultImages.length > 0 && (
              <div className="generated-grid">
                {job.resultImages.map((image, imageIndex) => (
                  <figure key={image} className="generated-grid__item">
                    <img src={image} alt={`Generated variation ${imageIndex + 1}`} />
                    <figcaption>Variation {imageIndex + 1}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
