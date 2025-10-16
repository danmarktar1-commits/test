import { z } from "zod";
import prisma from "../lib/prisma";
import { assertServerOnly } from "../lib/serverOnly";
import { ImageJobSchema, type ImageJob } from "./schema";

assertServerOnly();

const CreateImageJobInputSchema = z.object({
  userId: z.string(),
  sourceUrl: z.string().trim().min(1),
  metadata: z.unknown().optional()
});

const CompleteImageJobInputSchema = z.object({
  jobId: z.string(),
  outputUrl: z.string().trim().min(1),
  metadata: z.unknown().optional()
});

export type CreateImageJobInput = z.infer<typeof CreateImageJobInputSchema>;
export type CompleteImageJobInput = z.infer<typeof CompleteImageJobInputSchema>;

export async function createImageJob(rawInput: CreateImageJobInput): Promise<ImageJob> {
  const input = CreateImageJobInputSchema.parse(rawInput);

  const job = await prisma.imageJob.create({
    data: {
      userId: input.userId,
      sourceUrl: input.sourceUrl,
      metadata: input.metadata ?? null
    }
  });

  return ImageJobSchema.parse(job);
}

export async function markImageJobComplete(rawInput: CompleteImageJobInput): Promise<ImageJob> {
  const input = CompleteImageJobInputSchema.parse(rawInput);

  const job = await prisma.imageJob.update({
    where: { id: input.jobId },
    data: {
      status: "COMPLETE",
      outputUrl: input.outputUrl,
      completedAt: new Date(),
      metadata: input.metadata ?? undefined
    },
    include: {
      transactions: {
        orderBy: { createdAt: "desc" }
      }
    }
  });

  return ImageJobSchema.parse(job);
}

export async function listImageJobsForUser(userId: string): Promise<ImageJob[]> {
  const jobs = await prisma.imageJob.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      transactions: {
        orderBy: { createdAt: "desc" }
      }
    }
  });

  return jobs.map((job) => ImageJobSchema.parse(job));
}
