import Fastify from "fastify";
import type {Task, User} from "@learning/types";

const server = Fastify();

server.get("/api/tasks", async (request, reply): Promise<Task[]> => {
  return [{id: "1", title: "Sample Task", status: "in-progress"}];
});

server.get("/api/users", async (request, reply): Promise<User[]> => {
  return [
    {id: "1", name: "Sample User", email: "sample@example.com"},
    {id: "2", name: "Another User", email: "another@example.com"},
  ];
});

// add POST endpoint for creating a new user
server.post("/api/users", async (request, reply): Promise<User> => {
  const newUser = request.body as User;
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return {...newUser, id: crypto.randomUUID()};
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
