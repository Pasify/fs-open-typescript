import express from "express";

import patientsServices from "../services/patientServices.ts";
const router = express.Router();

router.get("/", (req, res) => {
  const data = patientsServices.getNonSensitivePatientsData();
  res.json(data).status(200);
});

export default router;
