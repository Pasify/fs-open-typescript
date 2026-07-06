import diagnosesData from "../data/diagnoses.ts";
import type { Diagnosis } from "../types.ts";
function getDiagnoses(): Diagnosis[] {
  return diagnosesData;
}

export default {
  getDiagnoses,
};
