import express from "express";
import { getNilai, createNilai } from "../controllers/nilaiController.js";

const router = express.Router();

router.get("/", getNilai);
router.post("/", createNilai);

export default router;
