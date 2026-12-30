import Router from "express";
import { validator } from "../middlewares/validate.middleware.js";
import { workspaceSchema } from "../validators/workspace.validator.js";
import { createWorkspace } from "../controllers/workspace.controller.js";
import { verifyAuth } from "../middlewares/auth.middleware.js";
const workspaceRouter = Router();

workspaceRouter
  .route("/create-workspace")
  .post(verifyAuth, validator(workspaceSchema), createWorkspace);
export { workspaceRouter };
