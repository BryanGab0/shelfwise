import "server-only";

import { z } from "zod";

import { genres, moods } from "@/types";

// Zod schemas for every value a query receives from a URL or a form. Invalid
// input from a reader is treated as "not found", never as an error.

export const slugSchema = z
  .string()
  .max(200)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const usernameSchema = z
  .string()
  .min(1)
  .max(40)
  .regex(/^[A-Za-z0-9._]+$/);

export const idSchema = z
  .string()
  .min(1)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/);

export const genreSchema = z.enum(genres);

export const moodSchema = z.enum(moods);

export const yearSchema = z.coerce.number().int().min(1900).max(2100);

export const limitSchema = z.number().int().min(1).max(1000);

export const searchQuerySchema = z.string().max(200);

/** The parsed value, or `null` when the input does not match the schema. */
export function parseInput<T>(schema: z.ZodType<T>, value: unknown): T | null {
  const result = schema.safeParse(value);
  return result.success ? result.data : null;
}
