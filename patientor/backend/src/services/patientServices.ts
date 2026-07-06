import patientData from "../data/patients.ts";
import type { Patient, NonSensitivePatientData } from "../types.ts";

function getPatients(): Patient[] {
  return patientData;
}

function getNonSensitivePatientsData(): NonSensitivePatientData[] {
  return patientData.map(({ ssn, ...rest }) => rest);
}

export default {
  getPatients,
  getNonSensitivePatientsData,
};
