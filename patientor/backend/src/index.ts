import express from "express";
import cors from "cors";

import diagnosesRouter from "./routes/diagnoses.ts";
import patientsRouter from "./routes/patient.ts";

const app = express();
app.use(express.json());

app.use(cors());
app.use(express.json());
const PORT = 3001;
app.get("/api/ping", (_req, res) => {
  res.send("pong").status(200);
});

app.use("/api/diagnoses", diagnosesRouter);
app.use("/api/patients", patientsRouter);
app.listen(PORT, () => {
  console.log(`app is listening on port ${PORT}`);
});
