import { z } from "zod";
import prisma from "../lib/prisma";
import { assertServerOnly } from "../lib/serverOnly";
import {
  UserProfileSchema,
  UserProfileWithRelationsSchema,
  type UserProfile,
  type UserProfileWithRelations
} from "./schema";

assertServerOnly();

const CreateUserProfileInputSchema = z.object({
  email: z.string().email(),
  displayName: z.string().trim().min(1).optional(),
  avatarUrl: z.string().trim().min(1).optional()
});

export type CreateUserProfileInput = z.infer<typeof CreateUserProfileInputSchema>;

export async function createUserProfile(rawInput: CreateUserProfileInput): Promise<UserProfile> {
  const input = CreateUserProfileInputSchema.parse(rawInput);

  const profile = await prisma.userProfile.create({
    data: {
      email: input.email,
      displayName: input.displayName ?? null,
      avatarUrl: input.avatarUrl ?? null
    }
  });

  return UserProfileSchema.parse(profile);
}

export async function getUserProfileById(id: string): Promise<UserProfileWithRelations | null> {
  const profile = await prisma.userProfile.findUnique({
    where: { id },
    include: {
      creditLedger: {
        include: {
          transactions: {
            orderBy: { createdAt: "desc" },
            take: 50
          }
        }
      },
      subscription: true,
      apiKeys: true,
      imageJobs: {
        orderBy: { createdAt: "desc" },
        take: 50,
        include: {
          transactions: true
        }
      }
    }
  });

  if (!profile) {
    return null;
  }

  return UserProfileWithRelationsSchema.parse(profile);
}

export async function getUserProfileByEmail(email: string): Promise<UserProfileWithRelations | null> {
  const profile = await prisma.userProfile.findUnique({
    where: { email },
    include: {
      creditLedger: {
        include: {
          transactions: {
            orderBy: { createdAt: "desc" },
            take: 50
          }
        }
      },
      subscription: true,
      apiKeys: true,
      imageJobs: {
        orderBy: { createdAt: "desc" },
        take: 50,
        include: {
          transactions: true
        }
      }
    }
  });

  if (!profile) {
    return null;
  }

  return UserProfileWithRelationsSchema.parse(profile);
}
