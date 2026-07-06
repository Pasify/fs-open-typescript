import express, { type Response } from "express";
import type { Diagnosis } from "../types.ts";
import diagnosesServices from "../services/diagnosesServices.ts";
const router = express.Router();

router.get("/", (req, res: Response<Diagnosis[]>) => {
  console.log(`diagnoses sent`);
  const data = diagnosesServices.getDiagnoses();
  res.send(data).status(200);
});

export default router;
