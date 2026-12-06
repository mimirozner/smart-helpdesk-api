import { z } from "zod";

export const createTicketSchema = z.object({
  title: z
    .string()
    .min(3, "Title must contain at least 3 characters"),

  description: z
    .string()
    .min(10, "Description must contain at least 10 characters"),

  categoryId: z
    .string()
    .min(1, "Category ID is required"),

  priority: z
    .enum(["low", "medium", "high"])
    .default("medium"),
});

export const updateTicketSchema = z
  .object({
    title: z
      .string()
      .min(3, "Title must contain at least 3 characters")
      .optional(),

    description: z
      .string()
      .min(10, "Description must contain at least 10 characters")
      .optional(),

    categoryId: z
      .string()
      .min(1, "Category ID is required")
      .optional(),

    priority: z
      .enum(["low", "medium", "high"])
      .optional(),

    status: z
      .enum(["open", "in_progress", "resolved"])
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });