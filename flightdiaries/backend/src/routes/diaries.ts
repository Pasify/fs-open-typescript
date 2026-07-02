import express from "express";
import diaryServices from "../services/dairyService.ts";
const router = express.Router();

router.get("/", (req, res) => {
  const data = diaryServices.getEntries();
  res.send(data);
  //   res.send(`Hello from the diaries route!, fetching all diaries!`);
});

router.post("/", (_, res) => {
  res.send(`saving a new diary entry!`);
});

export default router;
