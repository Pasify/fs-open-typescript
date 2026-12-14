import type { NewPatientEntry } from "./types.ts";
import { Gender } from "./types.ts";

function isString(param: unknown): param is string {
  return typeof param === "string" || param instanceof String;
}

//parse name, occupation, ssn, dateOfBirth, gender,

function isGender(param: string): param is Gender {
  return (Object.values(Gender) as string[]).includes(param);
}
function parseGender(param: unknown): Gender {
  if (!param || !isString(param) || !isGender(param)) {
    throw new Error(`Incorrect or missing gender: ${param}`);
  }
  return param;
}

function isDate(param: string): boolean {
  return Boolean(Date.parse(param));
}
function parseDateOfBirth(param: unknown): string {
  if (!param || !isString(param) || !isDate(param)) {
    throw new Error(`Incorrect or missing date of birth: ${param}`);
  }
  return param;
}

function stringParser(param: unknown, fieldName: string): string {
  if (!param || !isString(param) || param.trim() === "") {
    throw new Error(`Incorrect or missing ${fieldName}: ${param}`);
  }
  return param.trim();
}

function toNewPatientEntry(object: unknown): NewPatientEntry {
  if (!object || typeof object !== "object") {
    throw new Error("Incorrect or missing data");
  }

  if (
    "name" in object &&
    "dateOfBirth" in object &&
    "ssn" in object &&
    "gender" in object &&
    "occupation" in object
  ) {
    const newPatientEntry: NewPatientEntry = {
      name: stringParser(object.name, "name"),
      dateOfBirth: parseDateOfBirth(object.dateOfBirth),
      ssn: stringParser(object.ssn, "ssn"),
      gender: parseGender(object.gender),
      occupation: stringParser(object.occupation, "occupation"),
    };
    return newPatientEntry;
  }
  throw new Error("Incorrect data: some fields are missing");
}
export default toNewPatientEntry;
