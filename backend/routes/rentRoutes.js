import express from "express";
import { getRentPerSqft } from "../controllers/rentController.js";

const router = express.Router();

router.get("/rent", getRentPerSqft);

export default router;
