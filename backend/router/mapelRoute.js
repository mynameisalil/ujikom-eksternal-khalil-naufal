import express from "express";
import {
  getMapel,
  createMapel
} from "../controllers/mapelController.js";

const router = express.Router();

router.get("/", getMapel);
router.post("/", createMapel);

export default router;
