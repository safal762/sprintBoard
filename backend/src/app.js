import express, { json } from "express";
import { limit } from "./constant.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    baseUrl: process.env.CORS_URL,
    credentials: true,
  }),
);

app.use(express.json({ limit: limit }));
app.use(express.urlencoded({ limit: limit, extended: true }));

app.use(cookieParser());

export { app };
