import { NextResponse } from "next/server";
import { getPublicJob } from "@/app/lib/store/jobStore";

export const runtime = "nodejs";

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(_: Request, context: RouteParams) {
  const job = getPublicJob(context.params.id);

  if (!job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  return NextResponse.json({ job });
}
