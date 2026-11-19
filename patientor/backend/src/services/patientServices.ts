import { v4 as uuidv4 } from "uuid";
import patientData from "../data/patients.ts";
import type {
  Patient,
  NonSensitivePatientData,
  NewPatientEntry,
} from "../types.ts";

uuidv4(); // to generate a unique id for each patient;

function getPatients(): Patient[] {
  return patientData;
}

function getNonSensitivePatientsData(): NonSensitivePatientData[] {
  return patientData.map(({ ssn, ...rest }) => rest);
}

function addPatient(newPatientData: NewPatientEntry): Patient {
  const newPatientEntry = {
    ...newPatientData,
    id: uuidv4(),
  };
  patientData.push(newPatientEntry);
  return newPatientEntry;
}
export default {
  getPatients,
  getNonSensitivePatientsData,
  addPatient,
};
