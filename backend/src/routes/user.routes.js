import Router from "express"
import { clerkWebhook } from "../controllers/user.controller.js"

const webhookRouter=Router()

webhookRouter.route("/").post(clerkWebhook)

export {webhookRouter}