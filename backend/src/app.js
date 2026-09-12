import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

const allowedOrigins = process.env.ORIGIN.split(',')

app.use(cors({
  origin: allowedOrigins,
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


import clipboardRoutes from "./routes/clipboard.routes.js";
app.use("/api", clipboardRoutes);

export default app;