import Router from "express";
import { validator } from "../middlewares/validate.middleware.js";
import {
  getWorkspaceSchema,
  updateWorkspaceSchema,
  workspaceSchema,
  deleteWorkspaceSchema,
} from "../validators/workspace.validator.js";
import {
  createWorkspace,
  deleteWorkspace,
  getAllWorkspace,
  getWorkspace,
  updateWorkspace,
} from "../controllers/workspace.controller.js";
import { verifyAuth } from "../middlewares/auth.middleware.js";
const workspaceRouter = Router();

workspaceRouter
  .route("/create-workspace")
  .post(verifyAuth, validator(workspaceSchema), createWorkspace);

workspaceRouter
  .route("/get-workspace")
  .get(verifyAuth, validator(getWorkspaceSchema), getWorkspace);

workspaceRouter
  .route("/update-workspace/:workspaceId")
  .patch(verifyAuth, validator(updateWorkspaceSchema), updateWorkspace);

workspaceRouter
  .route("/delete-workspace/:workspaceId")
  .delete(verifyAuth, validator(deleteWorkspaceSchema), deleteWorkspace);

  workspaceRouter.route("/get-allworkspaces").get(verifyAuth,getAllWorkspace)
export { workspaceRouter };
