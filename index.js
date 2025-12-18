import express from "express";
import { rateLimiter } from "./rate-limiter.js";

const app = express();

app.use("/", rateLimiter({ windowSize: 15 * 60 * 100, limit: 10 }));

app.get("/user", (req, res) => {
  res.status(200).json({ name: "sourav", age: 20 });
});

app.listen(5000, () => console.log("server running 6000"));
