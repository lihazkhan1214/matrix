import { z } from "zod";

export const matrixDobSchema = z.object({
  dateOfBirth: z.string().min(1, "Date of birth is required"),
});

export type MatrixDobInput = z.infer<typeof matrixDobSchema>;
