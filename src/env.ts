import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().trim().min(1, "DATABASE_URL is required")
});

export const env = envSchema.parse(process.env);

export type Env = z.infer<typeof envSchema>;
