import express from "express";
import cors from "cors";
import { Log } from "./db";

const PORT = 8000;

const app = express();

app.use(
  express.json({
    limit: "50mb",
  }),
);

app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  }),
);

app.get("/logs", async (req, res) => {
  const logs = await Log.find().then((result) =>
    result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
  );

  return res.json(logs);
});

app.get("/:query", async (req, res) => {
  await Log.insertOne({
    query: req.params.query,
  });

  return res.json({
    message: `Responding from the backend t query: [${req.params.query}]!`,
    time: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log("===SERVER LISTENING ON PORT " + PORT + "===");
});
