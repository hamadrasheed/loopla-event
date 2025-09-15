import { z } from "zod";
import emojiRegex from "emoji-regex";

const endsWithEmoji = (s: string) => {
  const re = emojiRegex();
  const matches = [...s.matchAll(re)];
  if (matches.length === 0) return false;
  const last = matches[matches.length - 1];
  return (last.index ?? 0) + last[0].length === s.length;
};

export const CreateEventSchema = z.object({
  title: z.string().trim().min(1, "Title is required")
    .refine(endsWithEmoji, "Title must end with at least one emoji"),
  description: z.string().trim().optional().default(""),
  date: z.string().refine(d => !Number.isNaN(new Date(d).getTime()), "Date must be valid"),
  location: z.string().trim().min(1, "Location is required")
    .transform(s => s.toUpperCase()),
});

export const SortQuerySchema = z.object({
  sort: z.enum(["date", "title"]).optional().default("title"),
});
