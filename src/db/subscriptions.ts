import { z } from "zod";
import prisma from "../lib/prisma";
import { assertServerOnly } from "../lib/serverOnly";
import { SubscriptionMetadataSchema, type SubscriptionMetadata } from "./schema";

assertServerOnly();

const SubscriptionProviderEnum = SubscriptionMetadataSchema.shape.provider;
const SubscriptionStatusEnum = SubscriptionMetadataSchema.shape.status;

const UpsertSubscriptionInputSchema = z.object({
  userId: z.string(),
  provider: SubscriptionProviderEnum,
  status: SubscriptionStatusEnum,
  currentPlan: z.string().trim().min(1).optional(),
  currentPeriodEnd: z.coerce.date().optional(),
  metadata: z.unknown().optional()
});

export type UpsertSubscriptionInput = z.infer<typeof UpsertSubscriptionInputSchema>;

export async function getSubscriptionForUser(userId: string): Promise<SubscriptionMetadata | null> {
  const subscription = await prisma.subscriptionMetadata.findUnique({
    where: { userId }
  });

  if (!subscription) {
    return null;
  }

  return SubscriptionMetadataSchema.parse(subscription);
}

export async function upsertSubscriptionMetadata(rawInput: UpsertSubscriptionInput): Promise<SubscriptionMetadata> {
  const input = UpsertSubscriptionInputSchema.parse(rawInput);

  const subscription = await prisma.subscriptionMetadata.upsert({
    where: { userId: input.userId },
    update: {
      provider: input.provider,
      status: input.status,
      currentPlan: input.currentPlan ?? null,
      currentPeriodEnd: input.currentPeriodEnd ?? null,
      metadata: input.metadata ?? null
    },
    create: {
      userId: input.userId,
      provider: input.provider,
      status: input.status,
      currentPlan: input.currentPlan ?? null,
      currentPeriodEnd: input.currentPeriodEnd ?? null,
      metadata: input.metadata ?? null
    }
  });

  return SubscriptionMetadataSchema.parse(subscription);
}
