import diaries from "../data/entries.ts";
import type { DiaryEntry, NonSensitiveDiaryEntries } from "../types.ts";

function getEntries(): DiaryEntry[] {
  return diaries;
}

function getNonSensitiveEntries(): NonSensitiveDiaryEntries[] {
  return diaries.map(({ comment, ...rest }) => rest);
}

function addDiary() {
  return null;
}

export default {
  getEntries,
  addDiary,
  getNonSensitiveEntries,
};
