import express, { type Response } from "express";
import diaryServices from "../services/dairyService.ts";
import type { NonSensitiveDiaryEntries } from "../types.ts";
const router = express.Router();

router.get("/", (req, res: Response<NonSensitiveDiaryEntries[]>) => {
  const data = diaryServices.getNonSensitiveEntries();
  res.send(data);
  //   res.send(`Hello from the diaries route!, fetching all diaries!`);
});

router.post("/", (req, res) => {
  res.send(`saving a new diary entry!`);
  const { date, weather, visbility, comment } = req.body;

  const addedEntry = diaryServices.addDiary({
    date,
    weather,
    visbility,
    comment,
  });
  res.json(addedEntry);
});

router.get("/:id", (req, res) => {
  const diary = diaryServices.findById(Number(req.params.id));

  if (diary) {
    res.send(diary);
  } else {
    res.status(404).send({ error: "Diary entry not found!" });
  }
});
export default router;
