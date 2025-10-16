import { NextResponse } from "next/server";
import { listPublicJobs } from "@/app/lib/store/jobStore";

export const runtime = "nodejs";

export async function GET() {
  const jobs = listPublicJobs();
  return NextResponse.json({ jobs });
}
