import express, { type Response } from "express";
import diaryServices from "../services/dairyService.ts";
import type { NonSensitiveDiaryEntries } from "../types.ts";
const router = express.Router();

router.get("/", (req, res: Response<NonSensitiveDiaryEntries[]>) => {
  const data = diaryServices.getNonSensitiveEntries();
  res.send(data);
  //   res.send(`Hello from the diaries route!, fetching all diaries!`);
});

router.post("/", (_, res) => {
  res.send(`saving a new diary entry!`);
});

export default router;
