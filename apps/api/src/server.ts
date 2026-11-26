import Fastify from "fastify";
import type {Task} from "@learning/types";

const server = Fastify();

server.get("/api/tasks", async (request, reply): Promise<Task[]> => {
  return [{id: "1", title: "Sample Task", status: "in-progress"}];
});

server.get("*", async (request, reply): Promise<{status: string}> => {
  return {status: "ok"};
});

server.listen({port: 5001}, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
