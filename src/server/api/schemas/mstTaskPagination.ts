import { z } from "zod";

export const mstTaskPageSizeSchema = z.union([
  z.literal(10),
  z.literal(25),
  z.literal(50),
  z.literal(100),
  z.literal("all"),
]);

export const mstTaskPaginationInputSchema = z.object({
  page: z.number().int().min(0).default(0),
  pageSize: mstTaskPageSizeSchema.default(25),
});
