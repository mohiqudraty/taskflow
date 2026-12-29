import { z } from "zod";

export const createUserSchema = z.object({
  name: z
    .string({ error: "Name must be a string 1-255 characters" })
    .trim()
    .min(1, "Name must be at least 1 character")
    .max(255, "Name must be less than 255 characters"),
  age: z
    .int()
    .min(0, "Age must be a non-negative integer")
    .positive("Age must be a positive integer"),
  email: z
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters")
    .toLowerCase(),
});

export const updateUserSchema = createUserSchema
  .exactPartial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

export type CreateUserInputType = z.infer<typeof createUserSchema>;
export type UpdateUserInputType = z.infer<typeof updateUserSchema>;
