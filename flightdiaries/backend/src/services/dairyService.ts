import diaryData from "../data/entries.ts";
import type {
  DiaryEntry,
  NewDiaryEntry,
  NonSensitiveDiaryEntries,
} from "../types.ts";

const diaries: DiaryEntry[] = diaryData;

function getEntries(): DiaryEntry[] {
  return diaries;
}

function getNonSensitiveEntries(): NonSensitiveDiaryEntries[] {
  return diaries.map(({ comment, ...rest }) => rest);
}

function addDiary(entry: NewDiaryEntry): DiaryEntry {
  const newDiaryEntry = {
    id: Math.max(...diaries.map((d) => d.id)) + 1,
    ...entry,
  };
  diaries.push(newDiaryEntry);
  return newDiaryEntry;
}

function findById(id: number): DiaryEntry | undefined {
  const entry = diaryData.find((diary) => diary.id === id);
  return entry;
}
export default {
  getEntries,
  addDiary,
  getNonSensitiveEntries,
  findById,
};
