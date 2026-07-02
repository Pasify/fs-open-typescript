import diaryData from "../data/diaryentries.json" with { type: "json" };

function getEntries() {
  return diaryData;
}

function addDiary() {
  return null;
}

export default {
  getEntries,
  addDiary,
};
