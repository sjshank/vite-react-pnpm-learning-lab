import type {DynamicProfileSchema, ProfileSchema} from "./schema";
import type {z} from "zod";

// Type for profile form values inferred from Zod schema
export type ProfileValues = z.infer<typeof ProfileSchema>;

// Type for dynamic profile form values before Zod transformations
export type DynamicProfileValuesInput = z.input<typeof DynamicProfileSchema>;
// Type for dynamic profile form values after Zod transformations
export type DynamicProfileValuesOutput = z.output<typeof DynamicProfileSchema>;
