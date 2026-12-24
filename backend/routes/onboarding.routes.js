
import express from "express";

import {
  listOnboarding,
  getEmployeeOnboarding,
  updateEmployeeOnboarding,
} from "../controllers/onboarding.controller.js";

const router = express.Router();

router.get("/", listOnboarding);
router.get("/:employeeId", getEmployeeOnboarding);
router.put("/:employeeId", updateEmployeeOnboarding);

export default router;
