import express from "express";
import { setBudget, getBudgetSummary } from "../controllers/budgetController.js";

const router = express.Router();

router.post("/setBudget", setBudget);
router.get("/summary", getBudgetSummary);

export default router;