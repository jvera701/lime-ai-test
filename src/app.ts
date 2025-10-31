import "reflect-metadata";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppDataSource } from "./data-source";
import { seed } from "./seed";

import patientsRouter from "./routes/patients";
import notesRouter from "./routes/notes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "AI Scribe Notes API" });
});

app.use("/api/patients", patientsRouter);
app.use("/api/notes", notesRouter);

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

AppDataSource.initialize()
  .then(async () => {
    await seed();
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  })
  .catch((err) => console.error("Data Source init error", err));

export default app;
