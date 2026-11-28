import express from "express";
import {
    createReading,
    getReadings,
    updateReading,
    deleteReading,
} from "../controllers/reading.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";

const router = express.Router(); 

router.use(authenticateUser);

router.post("/", createReading); 
router.get("/", getReadings); 
router.patch("/:id", updateReading); 
router.delete("/:id", deleteReading); 

export default router;