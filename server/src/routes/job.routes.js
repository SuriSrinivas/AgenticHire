import { Router } from "express";
import { createJob, getJob, listJobs, updateJob } from "../controllers/job.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createJobSchema, updateJobSchema } from "../validators/job.validator.js";

const router = Router();

router.post("/", requireAuth, validate(createJobSchema), asyncHandler(createJob));
router.get("/", asyncHandler(listJobs));
router.get("/:id", asyncHandler(getJob));
router.put("/:id", requireAuth, validate(updateJobSchema), asyncHandler(updateJob));

export default router;
