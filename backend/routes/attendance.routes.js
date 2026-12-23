import express from "express";
import {
  listAttendance,
  saveAttendance,
} from "../controllers/attendance.controller.js";

const router = express.Router();

router.get("/", listAttendance);
router.post("/", saveAttendance);
export default router;
