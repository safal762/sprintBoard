import express from "express";
import { limit } from "./constant.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import {clerkMiddleware} from "@clerk/express"

import { webhookRouter } from "./routes/user.routes.js";
const app = express();

app.use(clerkMiddleware());

app.use(
  cors({
    origin: process.env.CORS_URL,
    credentials: true,
  }),
);

app.use(
  "/api/v1/webhooks",
  express.raw({ type: "application/json" }),
  webhookRouter
);


app.use(express.json({ limit }));
app.use(express.urlencoded({ limit, extended: true }));
app.use(cookieParser());




// routes

import { workspaceRouter } from "./routes/workspace.route.js";

app.use("/api/v1/workspace",workspaceRouter)

export { app };
