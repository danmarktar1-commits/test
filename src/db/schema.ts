import { z } from "zod";

const jsonValue: z.ZodType<unknown> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(jsonValue),
    z.record(jsonValue)
  ])
);

export const CreditLedgerTransactionSchema = z.object({
  id: z.string(),
  ledgerId: z.string(),
  jobId: z.string().nullable(),
  delta: z.number().int(),
  reason: z.string(),
  metadata: jsonValue.nullable(),
  createdAt: z.date()
});

export const CreditLedgerSchema = z.object({
  id: z.string(),
  userId: z.string(),
  balance: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  transactions: z.array(CreditLedgerTransactionSchema).optional()
});

export const ImageJobSchema = z.object({
  id: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  userId: z.string(),
  sourceUrl: z.string().trim().min(1),
  outputUrl: z.string().trim().min(1).nullable(),
  status: z.enum(["PENDING", "PROCESSING", "COMPLETE", "FAILED"]),
  requestedAt: z.date(),
  completedAt: z.date().nullable(),
  metadata: jsonValue.nullable(),
  transactions: z.array(CreditLedgerTransactionSchema).optional()
});

export const SubscriptionMetadataSchema = z.object({
  id: z.string(),
  userId: z.string(),
  provider: z.enum(["STRIPE", "LEMON_SQUEEZY", "MANUAL"]),
  status: z.enum(["ACTIVE", "INACTIVE", "TRIALING", "CANCELED", "PAST_DUE"]),
  currentPlan: z.string().nullable(),
  currentPeriodEnd: z.date().nullable(),
  metadata: jsonValue.nullable(),
  createdAt: z.date(),
  updatedAt: z.date()
});

export const ApiKeySchema = z.object({
  id: z.string(),
  userId: z.string(),
  keyHash: z.string(),
  label: z.string().nullable(),
  scopes: z.array(z.string()),
  createdAt: z.date(),
  lastUsedAt: z.date().nullable(),
  revokedAt: z.date().nullable()
});

export const UserProfileSchema = z.object({
  id: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  email: z.string().email(),
  displayName: z.string().nullable(),
  avatarUrl: z.string().trim().min(1).nullable()
});

export const UserProfileWithRelationsSchema = UserProfileSchema.extend({
  creditLedger: CreditLedgerSchema.nullable().optional(),
  subscription: SubscriptionMetadataSchema.nullable().optional(),
  apiKeys: z.array(ApiKeySchema).optional(),
  imageJobs: z.array(ImageJobSchema).optional()
});

export type CreditLedgerTransaction = z.infer<typeof CreditLedgerTransactionSchema>;
export type CreditLedger = z.infer<typeof CreditLedgerSchema>;
export type ImageJob = z.infer<typeof ImageJobSchema>;
export type SubscriptionMetadata = z.infer<typeof SubscriptionMetadataSchema>;
export type ApiKey = z.infer<typeof ApiKeySchema>;
export type UserProfile = z.infer<typeof UserProfileSchema>;
export type UserProfileWithRelations = z.infer<typeof UserProfileWithRelationsSchema>;
