import * as z from "zod";

// Zod schema for profile form validation using react-hook-form
export const ProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email address"),
  age: z.number().min(1, "Age must be a positive number"),
});

// Zod schema for profile form validation using react-hook-form
export const DynamicProfileSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    hasAge: z.boolean().default(false).optional(),
    age: z.number().min(1, "Age must be a positive number").optional(),
    phone: z.array(
      z
        .object({
          number: z.string().min(1, "Phone number is required"),
        })
        // Transform the object to just the number string
        .transform((val) => Number(val.number)),
    ),
  })
  // Custom refinement to ensure age is provided if hasAge is true
  .superRefine((values, context) => {
    if (values.hasAge && values.age === undefined) {
      context.addIssue({
        code: "custom",
        path: ["age"],
        message: "Age is required",
      });
    }
  });
