import { z } from "zod";
import prisma from "../lib/prisma";
import { assertServerOnly } from "../lib/serverOnly";
import { ApiKeySchema, type ApiKey } from "./schema";

assertServerOnly();

const CreateApiKeyInputSchema = z.object({
  userId: z.string(),
  keyHash: z.string().min(16),
  label: z.string().trim().min(1).optional(),
  scopes: z.array(z.string()).optional()
});

const RevokeApiKeyInputSchema = z.object({
  id: z.string()
});

export type CreateApiKeyInput = z.infer<typeof CreateApiKeyInputSchema>;
export type RevokeApiKeyInput = z.infer<typeof RevokeApiKeyInputSchema>;

export async function listApiKeysForUser(userId: string): Promise<ApiKey[]> {
  const keys = await prisma.apiKey.findMany({
    where: { userId },
    orderBy: [{ revokedAt: "asc" }, { createdAt: "desc" }]
  });

  return keys.map((key) => ApiKeySchema.parse(key));
}

export async function createApiKey(rawInput: CreateApiKeyInput): Promise<ApiKey> {
  const input = CreateApiKeyInputSchema.parse(rawInput);

  const apiKey = await prisma.apiKey.create({
    data: {
      userId: input.userId,
      keyHash: input.keyHash,
      label: input.label ?? null,
      scopes: input.scopes ?? []
    }
  });

  return ApiKeySchema.parse(apiKey);
}

export async function revokeApiKey(rawInput: RevokeApiKeyInput): Promise<ApiKey> {
  const input = RevokeApiKeyInputSchema.parse(rawInput);

  const apiKey = await prisma.apiKey.update({
    where: { id: input.id },
    data: {
      revokedAt: new Date()
    }
  });

  return ApiKeySchema.parse(apiKey);
}
