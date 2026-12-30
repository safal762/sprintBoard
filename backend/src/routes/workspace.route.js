import Router from "express"
import { validator } from "../middlewares/validate.middleware.js"
import {workspaceSchema} from "../validators/workspace.validator.js"
import { createWorkspace } from "../controllers/workspace.controller.js"
const workspaceRouter=Router()

workspaceRouter.route("/create-workspace").post(
    (req, res, next) => {
        console.log("Workspace route reached");
        next();
    },
    validator(workspaceSchema),
    createWorkspace
);
export {workspaceRouter}