import type { NewDiaryEntry } from "./types.ts";
import { Weather, Visibility } from "./types.ts";
//parser functions for each of the parameters
//comments
function isString(text: unknown): text is string {
  return typeof text === "string" || text instanceof String;
}
function parseComment(comment: string) {
  //Ensures that the comment exists and it is of the type String;
  if (!comment || !isString(comment)) {
    throw new Error(`Incorrect or missing comment`);
  }

  return comment;
}

// parsing date
function isDate(date: string): boolean {
  return Boolean(Date.parse(date));
}
function parseDate(date: unknown): string {
  if (!date || !isString(date) || !isDate(date)) {
    throw new Error(`Incorrect or missing date: ${date}`);
  }
  return date;
}

// parsing weather
function isWeather(param: string): param is Weather {
  return (Object.values(Weather) as string[]).includes(param);
}
function parseWeather(weather: unknown): Weather {
  if (!weather || !isString(weather) || !isWeather(weather)) {
    throw new Error(`Incorrect or missing weather: ${weather}`);
  }
  return weather;
}

//parse visibility
function isVisibility(params: string): params is Visibility {
  return (Object.values(Visibility) as string[]).includes(params);
}

function parseVisibility(visibility: unknown): Visibility {
  if (!isString(visibility) || !isVisibility(visibility)) {
    throw new Error(`incorrect or missing visibility: ${visibility}`);
  }
  return visibility;
}
function parseNewDiaryEntry(object: unknown): NewDiaryEntry {
  if (!object || typeof object !== "object") {
    throw new Error(`incorrect or missing data`);
  }

  if (
    `comment` in object &&
    "date" in object &&
    "weather" in object &&
    "visibility" in object
  ) {
    const newEntry: NewDiaryEntry = {
      weather: parseWeather(object.weather),
      visibility: parseVisibility(object.visibility),
      date: parseDate(object.date),
      comment: parseComment(object.comment),
    };
    return newEntry;
  }
  throw new Error("Incorrect data: some fields are missing");
}
export default parseNewDiaryEntry;
