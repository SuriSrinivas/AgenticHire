import { Router } from "express";
import { approve, getWorkflow, retryWorkflow, startWorkflow } from "../controllers/workflow.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { approvalSchema, startWorkflowSchema, workflowIdSchema } from "../validators/workflow.validator.js";

const router = Router();

router.post("/start", requireAuth, validate(startWorkflowSchema), asyncHandler(startWorkflow));
router.post("/retry", requireAuth, validate(workflowIdSchema), asyncHandler(retryWorkflow));
router.post("/approve", requireAuth, validate(approvalSchema), asyncHandler(approve));
router.get("/:id", requireAuth, asyncHandler(getWorkflow));

export default router;
