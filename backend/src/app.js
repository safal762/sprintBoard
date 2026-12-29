import express, { json } from "express";
import { limit } from "./constant.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import {clerkMiddleware} from "@clerk/express"

import { webhookRouter } from "./routes/user.routes.js";
const app = express();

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


app.use(clerkMiddleware())

app.use(express.json({ limit: limit }));
app.use(express.urlencoded({ limit: limit, extended: true }));

app.use(cookieParser());

export { app };
