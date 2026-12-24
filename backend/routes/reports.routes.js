import express from "express";
import {
  getReports,
  getReportExport,
} from "../controllers/reports.controller.js";

const router = express.Router();

router.get("/export", getReportExport);
router.get("/", getReports);

export default router;
