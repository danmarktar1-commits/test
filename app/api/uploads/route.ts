import { NextResponse } from "next/server";
import { enqueueJob, toPublicJob } from "@/app/lib/store/jobStore";
import type { PublicJobRecord } from "@/types/jobs";

export const runtime = "nodejs";

const ACCEPTED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "Image file is required." }, { status: 400 });
    }

    const typedFile = file as File;
    const mimeType = typedFile.type || "application/octet-stream";

    if (!ACCEPTED_TYPES.has(mimeType)) {
      return NextResponse.json({ error: "Unsupported file type provided." }, { status: 400 });
    }

    const arrayBuffer = await typedFile.arrayBuffer();
    const fileSize = arrayBuffer.byteLength;

    if (fileSize === 0) {
      return NextResponse.json({ error: "Uploaded file is empty." }, { status: 400 });
    }

    if (fileSize > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "Uploaded file is too large." }, { status: 400 });
    }

    const fileName = typedFile.name || `upload-${Date.now()}`;
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const dataUrl = `data:${mimeType};base64,${base64}`;

    const job = enqueueJob({
      filename: fileName,
      mimeType,
      sourceImageDataUrl: dataUrl
    });

    const publicJob: PublicJobRecord = toPublicJob(job);

    return NextResponse.json({ job: publicJob });
  } catch (error) {
    console.error("Failed to upload image", error);
    return NextResponse.json({ error: "Unexpected server error while processing upload." }, { status: 500 });
  }
}
