import express from "express";

import {
    getAdminProfile,
    updateAdminProfile,
} from "../controllers/adminProfile.controller.js";

const router = express.Router();

router.get("/", getAdminProfile);
router.put("/", updateAdminProfile);

export default router;
