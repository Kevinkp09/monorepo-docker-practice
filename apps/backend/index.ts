import express from "express";
import { prismaClient } from "db/client";
const app = express();
app.use(express.json());
console.log("DATABASE_URL:", process.env.DATABASE_URL);
app.get("/todos", async (req, res) => {
  const todos = await prismaClient.todo.findMany({});
  return res.json({ message: "Todos fetched successfully", todos });
});

app.post("/todos", async (req, res) => {
  const todo = await prismaClient.todo.create({
    data: {
      task: Math.random().toString(),
      done: true,
      user: { connect: { id: Math.random().toString() } },
    },
  });
  return res.json({ message: "Todo created successfully", todo });
});

app.get("/users", (req, res) => {
  prismaClient.user
    .findMany()
    .then((users: any) => {
      res.json(users);
    })
    .catch((err: Error) => {
      res.status(500).json({ error: err.message });
    });
});

app.post("/user", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return;
  }

  prismaClient.user
    .create({
      data: {
        username,
        password,
      },
    })
    .then((user) => {
      res.status(201).json(user);
    })
    .catch((err: Error) => {
      res.status(500).json({ error: err.message });
    });
});

app.listen(8080);
