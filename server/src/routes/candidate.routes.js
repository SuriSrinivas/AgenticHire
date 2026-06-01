import { Router } from "express";
import { getCandidate, listCandidates, uploadCandidate } from "../controllers/candidate.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { resumeUpload } from "../middleware/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post("/upload", resumeUpload.single("resume"), asyncHandler(uploadCandidate));
router.get("/", requireAuth, asyncHandler(listCandidates));
router.get("/:id", requireAuth, asyncHandler(getCandidate));

export default router;
