import diaries from "../data/entries.ts";
import type { DiaryEntry } from "../types.ts";

function getEntries(): DiaryEntry[] {
  return diaries;
}

function addDiary() {
  return null;
}

export default {
  getEntries,
  addDiary,
};
