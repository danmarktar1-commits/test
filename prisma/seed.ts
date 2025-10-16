import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { env } from "../src/env";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: env.DATABASE_URL
    }
  }
});

const daysFromNow = (days: number): Date => new Date(Date.now() + days * 24 * 60 * 60 * 1000);

async function main() {
  const user = await prisma.userProfile.upsert({
    where: { email: "demo@example.com" },
    update: {
      displayName: "Demo User",
      avatarUrl: "https://example.com/avatar.png"
    },
    create: {
      email: "demo@example.com",
      displayName: "Demo User",
      avatarUrl: "https://example.com/avatar.png"
    }
  });

  const ledger = await prisma.creditLedger.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      balance: 0
    }
  });

  await prisma.$transaction(async (tx) => {
    await tx.creditLedgerTransaction.create({
      data: {
        ledgerId: ledger.id,
        delta: 200,
        reason: "Initial credit grant",
        metadata: { source: "seed" }
      }
    });

    await tx.creditLedger.update({
      where: { id: ledger.id },
      data: {
        balance: { increment: 200 }
      }
    });
  });

  const job = await prisma.imageJob.create({
    data: {
      userId: user.id,
      sourceUrl: "https://example.com/uploads/cat.png",
      outputUrl: "https://example.com/processed/cat-art.png",
      status: "COMPLETE",
      completedAt: new Date(),
      metadata: {
        prompt: "Generate a watercolor reinterpretation of the uploaded cat photo",
        settings: { model: "v1-large", upscale: true }
      }
    }
  });

  await prisma.$transaction(async (tx) => {
    await tx.creditLedgerTransaction.create({
      data: {
        ledgerId: ledger.id,
        jobId: job.id,
        delta: -25,
        reason: "Image processing charge",
        metadata: { units: 25, reference: job.id }
      }
    });

    await tx.creditLedger.update({
      where: { id: ledger.id },
      data: {
        balance: { decrement: 25 }
      }
    });
  });

  await prisma.subscriptionMetadata.upsert({
    where: { userId: user.id },
    update: {
      provider: "STRIPE",
      status: "ACTIVE",
      currentPlan: "pro-monthly",
      currentPeriodEnd: daysFromNow(15),
      metadata: { subscriptionId: "sub_demo_123" }
    },
    create: {
      userId: user.id,
      provider: "STRIPE",
      status: "ACTIVE",
      currentPlan: "pro-monthly",
      currentPeriodEnd: daysFromNow(30),
      metadata: { subscriptionId: "sub_demo_123" }
    }
  });

  await prisma.apiKey.upsert({
    where: { id: "seed-api-key" },
    update: {
      userId: user.id,
      keyHash: "seed-api-key-hash",
      label: "Seed API key",
      scopes: ["image:read", "image:write"]
    },
    create: {
      id: "seed-api-key",
      userId: user.id,
      keyHash: "seed-api-key-hash",
      label: "Seed API key",
      scopes: ["image:read", "image:write"]
    }
  });

  console.log("Seed data has been successfully applied.");
}

main()
  .catch((error) => {
    console.error("Failed to seed database", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
