import express from "express";

import patientsServices from "../services/patientServices.ts";
import patientServices from "../services/patientServices.ts";
import toNewPatientEntry from "../utils.ts";
const router = express.Router();

router.get("/", (req, res) => {
  const data = patientsServices.getNonSensitivePatientsData();
  res.json(data).status(200);
});

router.post("/", (req, res) => {
  try {
    const newPatientEntry = toNewPatientEntry(req.body);

    const addedEntry = patientServices.addPatient(newPatientEntry);
    res.json(addedEntry);
  } catch (error: unknown) {
    let errorMessage = "something went wrong" + "Error: ";
    if (error instanceof Error) {
      errorMessage += "Error: " + error.message;
    }
    res.status(400).send(errorMessage);
  }
});
export default router;
