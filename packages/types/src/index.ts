import {z} from "zod";
// export type TaskStatus = "todo" | "in-progress" | "done";

// export interface Task {
//   id: string;
//   title: string;
//   status: TaskStatus;
// }

export const TaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.enum(["todo", "in-progress", "done"]),
});

export type Task = z.infer<typeof TaskSchema>;
export const TaskStatusSchema = z.enum(["todo", "in-progress", "done"]);
export type TaskStatus = z.infer<typeof TaskStatusSchema>;
