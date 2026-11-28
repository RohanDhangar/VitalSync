import express from "express";
import {
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport,
} from "../controllers/report.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js"; 

const router = express.Router(); 

router.use(authenticateUser); 

router.get("/daily", getDailyReport); 
router.get("/month-to-date", getMonthToDateReport);
router.get("/previous-month", getPreviousMonthReport); 

export default router; 