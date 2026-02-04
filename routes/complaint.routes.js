import express from "express";
import {
  getAllComplaints,
  createComplaint,
  resolveComplaint,
  deleteComplaint
} from "../controllers/complaint.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";


const router = express.Router();

router.get("/", getAllComplaints);
router.post("/", createComplaint);

router.put("/:id", authMiddleware, resolveComplaint);
router.delete("/:id", authMiddleware, deleteComplaint);

export default router;
