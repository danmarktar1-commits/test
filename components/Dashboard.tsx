"use client";

import { useState } from "react";
import type { PublicJobRecord } from "@/types/jobs";
import { JobStatusList } from "./JobStatusList";
import { UploadDropzone } from "./UploadDropzone";

export function Dashboard() {
  const [highlightedJobId, setHighlightedJobId] = useState<string | null>(null);

  const handleJobCreated = (job: PublicJobRecord) => {
    setHighlightedJobId(job.id);
  };

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div className="dashboard__titles">
          <p className="eyebrow">Nano Banana Labs</p>
          <h1 className="page-title">Image processing pipeline</h1>
          <p className="page-subtitle">
            Upload images, monitor processing progress, and review AI-generated variations in real time.
          </p>
        </div>
      </header>

      <UploadDropzone onJobCreated={handleJobCreated} />
      <JobStatusList pollIntervalMs={4000} highlightedJobId={highlightedJobId} />
    </div>
  );
}
