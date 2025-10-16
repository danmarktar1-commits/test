import { z } from "zod";
import prisma from "../lib/prisma";
import { assertServerOnly } from "../lib/serverOnly";
import {
  CreditLedgerSchema,
  CreditLedgerTransactionSchema,
  type CreditLedger,
  type CreditLedgerTransaction
} from "./schema";

assertServerOnly();

const AdjustCreditBalanceInputSchema = z.object({
  userId: z.string(),
  delta: z.number().int(),
  reason: z.string().trim().min(1),
  jobId: z.string().optional(),
  metadata: z.unknown().optional()
});

export type AdjustCreditBalanceInput = z.infer<typeof AdjustCreditBalanceInputSchema>;

export async function getCreditLedgerForUser(userId: string): Promise<CreditLedger | null> {
  const ledger = await prisma.creditLedger.findUnique({
    where: { userId },
    include: {
      transactions: {
        orderBy: { createdAt: "desc" },
        take: 50
      }
    }
  });

  if (!ledger) {
    return null;
  }

  return CreditLedgerSchema.parse(ledger);
}

export async function adjustCreditBalance(rawInput: AdjustCreditBalanceInput): Promise<{
  ledger: CreditLedger;
  transaction: CreditLedgerTransaction;
}> {
  const input = AdjustCreditBalanceInputSchema.parse(rawInput);

  const result = await prisma.$transaction(async (tx) => {
    const ledger = await tx.creditLedger.upsert({
      where: { userId: input.userId },
      update: {},
      create: {
        userId: input.userId,
        balance: 0
      }
    });

    const transaction = await tx.creditLedgerTransaction.create({
      data: {
        ledgerId: ledger.id,
        jobId: input.jobId ?? null,
        delta: input.delta,
        reason: input.reason,
        metadata: input.metadata ?? null
      }
    });

    const updatedLedger = await tx.creditLedger.update({
      where: { id: ledger.id },
      data: {
        balance: {
          increment: input.delta
        }
      },
      include: {
        transactions: {
          orderBy: { createdAt: "desc" },
          take: 50
        }
      }
    });

    return { updatedLedger, transaction };
  });

  return {
    ledger: CreditLedgerSchema.parse(result.updatedLedger),
    transaction: CreditLedgerTransactionSchema.parse(result.transaction)
  };
}
