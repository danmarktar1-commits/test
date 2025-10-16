"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import type { PublicJobRecord } from "@/types/jobs";

const ACCEPTED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

type UploadDropzoneProps = {
  onJobCreated?: (job: PublicJobRecord) => void;
};

type UploadResponse = {
  job: PublicJobRecord;
};

export function UploadDropzone({ onJobCreated }: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return undefined;
    }

    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [selectedFile]);

  const resetState = useCallback(() => {
    setSelectedFile(null);
    setError(null);
    setIsUploading(false);
    setSuccessMessage(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, []);

  const validateFile = useCallback((file: File | null) => {
    if (!file) {
      return "Unable to read file from drag-and-drop.";
    }

    if (!ACCEPTED_TYPES.has(file.type)) {
      return "Only PNG, JPEG, and WEBP images are supported.";
    }

    if (file.size > MAX_FILE_SIZE) {
      return "Images must be smaller than 5MB.";
    }

    return null;
  }, []);

  const handleFileSelection = useCallback(
    (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) {
        return;
      }

      const file = fileList[0];
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        setSelectedFile(null);
        return;
      }

      setSelectedFile(file);
      setError(null);
      setSuccessMessage(null);
    },
    [validateFile]
  );

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragging(false);
      handleFileSelection(event.dataTransfer?.files ?? null);
    },
    [handleFileSelection]
  );

  const onInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      handleFileSelection(event.target.files);
    },
    [handleFileSelection]
  );

  const startUpload = useCallback(async () => {
    if (!selectedFile) {
      setError("Select an image before starting the upload.");
      return;
    }

    const validationError = validateFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    setIsUploading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/uploads", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Upload failed");
      }

      const body = (await response.json()) as UploadResponse;
      if (!body.job) {
        throw new Error("Server did not return a job identifier.");
      }

      setSuccessMessage("Upload queued successfully. Processing will begin shortly.");
      onJobCreated?.(body.job);
      setSelectedFile(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    } catch (exception) {
      const message = exception instanceof Error ? exception.message : "Unexpected error";
      setError(message);
    } finally {
      setIsUploading(false);
    }
  }, [onJobCreated, selectedFile, validateFile]);

  return (
    <section className="panel">
      <div
        className={`dropzone${isDragging ? " dropzone--dragging" : ""}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        role="presentation"
      >
        <input
          ref={inputRef}
          type="file"
          accept={Array.from(ACCEPTED_TYPES).join(",")}
          onChange={onInputChange}
          hidden
        />
        <div className="dropzone__content">
          <p className="dropzone__title">Drag and drop an image</p>
          <p className="dropzone__subtitle">PNG, JPG, or WEBP up to 5MB</p>
          <button
            className="button"
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isUploading}
          >
            Choose a file
          </button>
        </div>
      </div>

      {previewUrl && (
        <div className="preview">
          <img src={previewUrl} alt={selectedFile?.name ?? "Selected image preview"} />
          <div>
            <p className="preview__filename">{selectedFile?.name}</p>
            <p className="preview__meta">
              {Math.round((selectedFile?.size ?? 0) / 1024)} KB
              {selectedFile?.type ? ` · ${selectedFile.type.toUpperCase()}` : ""}
            </p>
          </div>
        </div>
      )}

      <div className="actions">
        <button
          className="button button--primary"
          type="button"
          onClick={startUpload}
          disabled={isUploading || !selectedFile}
        >
          {isUploading ? "Uploading..." : "Start processing"}
        </button>
        <button className="button button--ghost" type="button" onClick={resetState} disabled={isUploading}>
          Reset
        </button>
      </div>

      {error && <p className="alert alert--error">{error}</p>}
      {successMessage && <p className="alert alert--success">{successMessage}</p>}
    </section>
  );
}
