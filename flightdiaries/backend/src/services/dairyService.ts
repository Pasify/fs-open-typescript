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

function findById(id: number): DiaryEntry | undefined {
  const entry = diaries.find((diary) => diary.id === id);
  return entry;
}
export default {
  getEntries,
  addDiary,
  getNonSensitiveEntries,
  findById,
};
